import { Injectable } from "@nestjs/common";
import * as bcrypt from "bcrypt";
import { randomBytes } from "crypto";
import { AuthRepository } from "./auth.repository";
import { EmailLoginDto } from "./dto/email-login.dto";
import { RefreshTokenDto } from "./dto/refresh-token.dto";
import { SignupDto } from "./dto/signup.dto";
import { SocialLoginDto } from "./dto/social-login.dto";

const ACCESS_TOKEN_TTL_MS = 1000 * 60 * 15;
const REFRESH_TOKEN_TTL_MS = 1000 * 60 * 60 * 24 * 30;

type AuthenticatedUser = {
  id: string;
  email: string;
  nickname: string;
  role: string;
};

@Injectable()
export class AuthService {
  constructor(private readonly authRepository: AuthRepository) {}

  private buildAccessToken(userId: string) {
    return `atk.${userId}.${Date.now() + ACCESS_TOKEN_TTL_MS}.${randomBytes(24).toString("hex")}`;
  }

  private async createSessionTokens(userId: string) {
    const refreshSecret = randomBytes(32).toString("hex");
    const refreshSecretHash = await bcrypt.hash(refreshSecret, 10);
    const expiresAt = new Date(Date.now() + REFRESH_TOKEN_TTL_MS);
    const session = await this.authRepository.createSession(
      userId,
      refreshSecretHash,
      expiresAt,
    );

    return {
      accessToken: this.buildAccessToken(userId),
      refreshToken: `${session.id}.${refreshSecret}`,
      refreshTokenExpiresAt: expiresAt,
    };
  }

  private extractUserIdFromAccessToken(accessToken?: string) {
    if (!accessToken) {
      return null;
    }

    const [prefix, userId] = accessToken.split(".");
    if (prefix !== "atk" || !userId) {
      return null;
    }

    return userId;
  }

  private async buildAuthResponse(user: AuthenticatedUser) {
    const tokens = await this.createSessionTokens(user.id);

    return {
      ok: true,
      user,
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
      refreshTokenExpiresAt: tokens.refreshTokenExpiresAt,
    };
  }

  async emailLogin(dto: EmailLoginDto) {
    const user = await this.authRepository.findUserByEmail(dto.email);
    const emailAccount = user?.authAccounts.find(
      (a: { provider: string; passwordHash: string | null }) =>
        a.provider === "email",
    );

    if (
      !user ||
      !emailAccount ||
      !emailAccount.passwordHash ||
      !(await bcrypt.compare(dto.password, emailAccount.passwordHash))
    ) {
      return {
        ok: false,
        message: "INVALID_CREDENTIALS",
      };
    }

    return {
      strategy: "email",
      ...(await this.buildAuthResponse({
        id: user.id,
        email: user.email,
        nickname: user.nickname,
        role: user.role,
      })),
    };
  }

  async socialLogin(dto: SocialLoginDto) {
    const user = await this.authRepository.upsertSocialUser(
      dto.provider,
      dto.providerToken,
    );

    return {
      strategy: "social",
      provider: dto.provider,
      ...(await this.buildAuthResponse({
        id: user.id,
        email: user.email,
        nickname: user.nickname,
        role: user.role,
      })),
    };
  }

  async signup(dto: SignupDto) {
    const exists = await this.authRepository.findUserByEmail(dto.email);
    if (exists) {
      return {
        ok: false,
        message: "EMAIL_ALREADY_EXISTS",
      };
    }

    const passwordHash = await bcrypt.hash(dto.password, 10);
    const user = await this.authRepository.createSignup(dto, passwordHash);

    return this.buildAuthResponse({
      id: user.id,
      email: user.email,
      nickname: user.nickname,
      role: user.role,
    });
  }

  async refresh(refreshToken?: string) {
    if (!refreshToken) {
      return {
        ok: false,
        message: "INVALID_REFRESH_TOKEN",
      };
    }

    const [sessionId, refreshSecret] = refreshToken.split(".");
    if (!sessionId || !refreshSecret) {
      return {
        ok: false,
        message: "INVALID_REFRESH_TOKEN",
      };
    }

    const session = await this.authRepository.findSessionById(sessionId);
    if (!session || session.expiresAt < new Date()) {
      return {
        ok: false,
        message: "INVALID_REFRESH_TOKEN",
      };
    }

    const matches = await bcrypt.compare(refreshSecret, session.refreshToken);
    if (!matches) {
      return {
        ok: false,
        message: "INVALID_REFRESH_TOKEN",
      };
    }

    const nextRefreshSecret = randomBytes(32).toString("hex");
    const nextRefreshSecretHash = await bcrypt.hash(nextRefreshSecret, 10);
    const expiresAt = new Date(Date.now() + REFRESH_TOKEN_TTL_MS);
    await this.authRepository.updateSession(
      session.id,
      nextRefreshSecretHash,
      expiresAt,
    );

    return {
      ok: true,
      userId: session.userId,
      accessToken: this.buildAccessToken(session.userId),
      refreshToken: `${session.id}.${nextRefreshSecret}`,
      refreshTokenExpiresAt: expiresAt,
      role: null,
    };
  }

  async logout(refreshToken?: string) {
    const sessionId = refreshToken?.split(".")[0];
    if (sessionId) {
      await this.authRepository.deleteSessionById(sessionId);
    }

    return {
      ok: true,
    };
  }

  async getMe(accessToken?: string) {
    const userId = this.extractUserIdFromAccessToken(accessToken);
    const user = userId ? await this.authRepository.getUserById(userId) : null;

    return {
      ok: !!user,
      user: user
        ? {
            id: user.id,
            email: user.email,
            nickname: user.nickname,
            role: user.role,
          }
        : null,
    };
  }

  async getBootstrapStatus() {
    const hasAdmin = await this.authRepository.hasAdminUser();
    return {
      ok: true,
      hasAdmin,
    };
  }
}
