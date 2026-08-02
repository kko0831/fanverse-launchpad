import { Injectable } from "@nestjs/common";
import * as fs from "fs";
import * as path from "path";
import { PrismaService } from "../../prisma.service";
import { SignupDto } from "./dto/signup.dto";

const prismaClientCandidates = [
  path.resolve(__dirname, "..", "..", "..", "generated", "prisma"),
  path.resolve(__dirname, "..", "..", "generated", "prisma"),
  path.resolve(__dirname, "..", "generated", "prisma"),
].filter((candidate) => fs.existsSync(candidate));

if (prismaClientCandidates.length === 0) {
  throw new Error("Prisma client generation not found for auth repository");
}

const { Prisma } = require(
  prismaClientCandidates[0],
) as typeof import("../../../generated/prisma");

@Injectable()
export class AuthRepository {
  constructor(private readonly prisma: PrismaService) {}

  findUserByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email },
      include: { authAccounts: true },
    });
  }

  findSession(refreshToken: string) {
    return this.prisma.session.findFirst({
      where: { refreshToken },
    });
  }

  findSessionById(sessionId: string) {
    return this.prisma.session.findUnique({
      where: { id: sessionId },
    });
  }

  createSession(userId: string, refreshToken: string, expiresAt: Date) {
    return this.prisma.session.create({
      data: {
        userId,
        refreshToken,
        expiresAt,
      },
    });
  }

  updateSession(sessionId: string, refreshToken: string, expiresAt: Date) {
    return this.prisma.session.update({
      where: { id: sessionId },
      data: {
        refreshToken,
        expiresAt,
      },
    });
  }

  deleteSessionById(sessionId: string) {
    return this.prisma.session.deleteMany({
      where: { id: sessionId },
    });
  }

  async createSignup(dto: SignupDto, passwordHash: string) {
    return this.prisma.$transaction(async (tx: any) => {
      const user = await tx.user.create({
        data: {
          email: dto.email,
          nickname: dto.nickname,
        },
      });

      await tx.authAccount.create({
        data: {
          userId: user.id,
          provider: "email",
          providerAccountId: dto.email,
          passwordHash,
        },
      });

      await tx.userProfile.create({
        data: {
          userId: user.id,
        },
      });

      return user;
    });
  }

  async upsertSocialUser(provider: string, providerToken: string) {
    const account = await this.prisma.authAccount.findUnique({
      where: {
        provider_providerAccountId: {
          provider,
          providerAccountId: providerToken,
        },
      },
      include: { user: true },
    });

    if (account?.user) {
      return account.user;
    }

    return this.prisma.$transaction(async (tx: any) => {
      const user = await tx.user.create({
        data: {
          email: `${provider}_${Date.now()}@social.local`,
          nickname: `${provider}_user_${Date.now()}`,
        },
      });

      await tx.authAccount.create({
        data: {
          userId: user.id,
          provider,
          providerAccountId: providerToken,
        },
      });

      await tx.userProfile.create({
        data: {
          userId: user.id,
        },
      });

      return user;
    });
  }

  getUserById(userId: string) {
    return this.prisma.user.findUnique({
      where: { id: userId },
    });
  }

  getFirstUser() {
    return this.prisma.user.findFirst({
      orderBy: { createdAt: "asc" },
    });
  }

  async hasAdminUser() {
    const count = await this.prisma.user.count({
      where: { role: "ADMIN" },
    });

    return count > 0;
  }
}
