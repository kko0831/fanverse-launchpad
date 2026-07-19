import { Injectable } from "@nestjs/common";
import { Prisma } from "@prisma/client";
import { PrismaService } from "../../prisma.service";
import { SignupDto } from "./dto/signup.dto";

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
    return this.prisma.$transaction(async (tx: Prisma.TransactionClient) => {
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

    return this.prisma.$transaction(async (tx: Prisma.TransactionClient) => {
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
}
