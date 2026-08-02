import { Body, Controller, Get, Headers, Post, Req, Res } from "@nestjs/common";
import type { Request, Response } from "express";
import { EmailLoginDto } from "./dto/email-login.dto";
import { RefreshTokenDto } from "./dto/refresh-token.dto";
import { SignupDto } from "./dto/signup.dto";
import { SocialLoginDto } from "./dto/social-login.dto";
import { AuthService } from "./auth.service";

const REFRESH_COOKIE_NAME = "fanverse_refresh_token";
const ROLE_COOKIE_NAME = "fanverse_role";

function refreshCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 1000 * 60 * 60 * 24 * 30,
  };
}

function roleCookieOptions() {
  return {
    httpOnly: false,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 1000 * 60 * 60 * 24 * 30,
  };
}

function hasRefreshToken(payload: {
  ok: boolean;
  refreshToken?: string;
  user?: { role?: string };
}): payload is { ok: true; refreshToken: string } {
  return payload.ok === true && typeof payload.refreshToken === "string";
}

function hasUserRole(payload: {
  ok: boolean;
  user?: { role?: string } | null;
}): payload is { ok: true; user: { role: string } } {
  return payload.ok === true && typeof payload.user?.role === "string";
}

@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("email/login")
  async emailLogin(
    @Body() dto: EmailLoginDto,
    @Res({ passthrough: true }) response: Response,
  ) {
    const result = await this.authService.emailLogin(dto);
    if (hasRefreshToken(result)) {
      response.cookie(
        REFRESH_COOKIE_NAME,
        result.refreshToken,
        refreshCookieOptions(),
      );
      if (hasUserRole(result)) {
        response.cookie(
          ROLE_COOKIE_NAME,
          result.user.role,
          roleCookieOptions(),
        );
      }
      const { refreshToken: _refreshToken, ...body } = result;
      return body;
    }

    return result;
  }

  @Post("social/login")
  async socialLogin(
    @Body() dto: SocialLoginDto,
    @Res({ passthrough: true }) response: Response,
  ) {
    const result = await this.authService.socialLogin(dto);
    if (hasRefreshToken(result)) {
      response.cookie(
        REFRESH_COOKIE_NAME,
        result.refreshToken,
        refreshCookieOptions(),
      );
      if (hasUserRole(result)) {
        response.cookie(
          ROLE_COOKIE_NAME,
          result.user.role,
          roleCookieOptions(),
        );
      }
      const { refreshToken: _refreshToken, ...body } = result;
      return body;
    }

    return result;
  }

  @Post("signup")
  async signup(
    @Body() dto: SignupDto,
    @Res({ passthrough: true }) response: Response,
  ) {
    const result = await this.authService.signup(dto);
    if (hasRefreshToken(result)) {
      response.cookie(
        REFRESH_COOKIE_NAME,
        result.refreshToken,
        refreshCookieOptions(),
      );
      if (hasUserRole(result)) {
        response.cookie(
          ROLE_COOKIE_NAME,
          result.user.role,
          roleCookieOptions(),
        );
      }
      const { refreshToken: _refreshToken, ...body } = result;
      return body;
    }

    return result;
  }

  @Post("refresh")
  async refresh(
    @Req() request: Request,
    @Body() dto: RefreshTokenDto,
    @Res({ passthrough: true }) response: Response,
  ) {
    const result = await this.authService.refresh(
      request.cookies?.[REFRESH_COOKIE_NAME] ?? dto.refreshToken,
    );

    if (hasRefreshToken(result)) {
      response.cookie(
        REFRESH_COOKIE_NAME,
        result.refreshToken,
        refreshCookieOptions(),
      );
      const { refreshToken: _refreshToken, ...body } = result;
      return body;
    } else {
      response.clearCookie(REFRESH_COOKIE_NAME, refreshCookieOptions());
      response.clearCookie(ROLE_COOKIE_NAME, roleCookieOptions());
    }

    return result;
  }

  @Post("logout")
  async logout(
    @Req() request: Request,
    @Body() dto: RefreshTokenDto,
    @Res({ passthrough: true }) response: Response,
  ) {
    const result = await this.authService.logout(
      request.cookies?.[REFRESH_COOKIE_NAME] ?? dto.refreshToken,
    );
    response.clearCookie(REFRESH_COOKIE_NAME, refreshCookieOptions());
    response.clearCookie(ROLE_COOKIE_NAME, roleCookieOptions());
    return result;
  }

  @Get("me")
  me(@Headers("authorization") authorization?: string) {
    const accessToken = authorization?.replace(/^Bearer\s+/i, "");
    return this.authService.getMe(accessToken);
  }

  @Get("bootstrap-status")
  bootstrapStatus() {
    return this.authService.getBootstrapStatus();
  }
}
