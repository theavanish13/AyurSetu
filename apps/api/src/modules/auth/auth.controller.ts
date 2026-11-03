import { Body, Controller, Get, HttpCode, HttpStatus, Patch, Post, Req, Res, UseGuards } from "@nestjs/common";
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";
import type { Request, Response } from "express";
import { AuthService, IssuedSession, RequestContext } from "./auth.service";
import { AppConfigService } from "../../config/app-config.service";
import { LoginDto, RegisterDto, RequestOtpDto, ResetPasswordDto, UpdateProfileDto, VerifyOtpDto } from "./dto/create-auth.dto";
import { AuthenticatedUser, CurrentUser, JwtAuthGuard } from "./jwt-auth.guard";

export const REFRESH_COOKIE = "ayursetu_rt";
/** The admin console keeps a separate session so signing out of one app doesn't sign out the other. */
export const ADMIN_REFRESH_COOKIE = "ayursetu_admin_rt";
const ADMIN_CLIENT = "AyurSetu-Admin";

@ApiTags("Auth")
@Controller("auth")
export class AuthController {
  constructor(
    private readonly service: AuthService,
    private readonly config: AppConfigService,
  ) {}

  @Post("register")
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: "Create a customer or distributor account and start a session" })
  @ApiResponse({ status: 201, description: "Account created; verification code sent to the email" })
  @ApiResponse({ status: 409, description: "Email or mobile already registered" })
  async register(@Body() dto: RegisterDto, @Req() req: Request, @Res({ passthrough: true }) res: Response) {
    const { session, verification } = await this.service.register(dto, this.context(req));
    return { ...this.startSession(req, res, session), verification };
  }

  @Post("login")
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: "Log in with email or mobile and password" })
  @ApiResponse({ status: 401, description: "Incorrect credentials" })
  @ApiResponse({ status: 429, description: "Temporarily locked after repeated failures" })
  async login(@Body() dto: LoginDto, @Req() req: Request, @Res({ passthrough: true }) res: Response) {
    const session = await this.service.login(dto, this.context(req), { requireAdminRole: this.isAdmin(req) });
    return this.startSession(req, res, session);
  }

  @Post("otp/request")
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: "Send a 6-digit code for OTP login, contact verification or password reset" })
  requestOtp(@Body() dto: RequestOtpDto) {
    return this.service.requestOtp(dto);
  }

  @Post("otp/login")
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: "Log in with a one-time code" })
  async otpLogin(@Body() dto: VerifyOtpDto, @Req() req: Request, @Res({ passthrough: true }) res: Response) {
    const session = await this.service.loginWithOtp(dto, this.context(req), { requireAdminRole: this.isAdmin(req) });
    return this.startSession(req, res, session);
  }

  @Post("verify")
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: "Confirm an email or mobile number with the code sent to it" })
  verify(@Body() dto: VerifyOtpDto) {
    return this.service.verifyContact(dto);
  }

  @Post("password/reset")
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: "Set a new password using a reset code; signs out all sessions" })
  resetPassword(@Body() dto: ResetPasswordDto) {
    return this.service.resetPassword(dto);
  }

  @Post("refresh")
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: "Rotate the refresh cookie and issue a new access token" })
  async refresh(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    try {
      const session = await this.service.refresh(req.cookies?.[this.cookieName(req)], this.context(req), {
        requireAdminRole: this.isAdmin(req),
      });
      return this.startSession(req, res, session);
    } catch (err) {
      this.clearCookie(req, res);
      throw err;
    }
  }

  @Post("logout")
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: "End the current session and clear the refresh cookie" })
  async logout(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    const result = await this.service.logout(req.cookies?.[this.cookieName(req)]);
    this.clearCookie(req, res);
    return result;
  }

  @Get("me")
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: "Current user profile" })
  me(@CurrentUser() user: AuthenticatedUser) {
    return this.service.me(user.id, user.sessionId);
  }

  @Patch("me")
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: "Update your name and mobile number (a changed mobile must be re-verified)" })
  @ApiResponse({ status: 409, description: "Mobile number already linked to another account" })
  updateMe(@CurrentUser() user: AuthenticatedUser, @Body() dto: UpdateProfileDto) {
    return this.service.updateProfile(user.id, user.sessionId, dto);
  }

  private isAdmin(req: Request) {
    return req.headers["x-client-platform"] === ADMIN_CLIENT;
  }

  private cookieName(req: Request) {
    return this.isAdmin(req) ? ADMIN_REFRESH_COOKIE : REFRESH_COOKIE;
  }

  private context(req: Request): RequestContext {
    return { ipAddress: req.ip, userAgent: req.headers["user-agent"]?.slice(0, 500) };
  }

  private cookieOptions() {
    return {
      httpOnly: true,
      secure: this.config.isProduction,
      sameSite: "lax" as const,
      path: `/${this.config.app.apiPrefix.replace(/^\/+|\/+$/g, "")}/auth`,
    };
  }

  /** Puts the refresh token in an httpOnly cookie; only the short-lived access token reaches JavaScript. */
  private startSession(req: Request, res: Response, session: IssuedSession) {
    res.cookie(this.cookieName(req), session.refreshToken, {
      ...this.cookieOptions(),
      ...(session.persistent ? { maxAge: session.refreshMaxAgeSeconds * 1000 } : {}),
    });
    return { accessToken: session.accessToken, expiresIn: session.expiresIn, user: session.user };
  }

  private clearCookie(req: Request, res: Response) {
    res.clearCookie(this.cookieName(req), this.cookieOptions());
  }
}
