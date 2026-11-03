import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  HttpException,
  HttpStatus,
  Injectable,
  Logger,
  UnauthorizedException,
} from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import * as crypto from 'crypto';
import { OtpPurpose, PlatformRole, User, UserStatus } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { AppConfigService } from '../../config/app-config.service';
import { NotificationsService } from '../notifications/notifications.service';
import { ADMIN_CONSOLE_ROLES } from './jwt-auth.guard';
import { DLT_TEMPLATES } from '../notifications/templates/dlt-templates';
import { LoginDto, OtpRequestPurpose, RegisterDto, RequestOtpDto, ResetPasswordDto, UpdateProfileDto, VerifyOtpDto } from './dto/create-auth.dto';
import { parseDurationSeconds, sha256Hex, signJwt } from './jwt.util';
import { isEmailIdentifier, normalizeIdentifier, normalizePhone, phoneLookupVariants } from './identity.util';

const MAX_FAILED_LOGINS = 5;
const LOCK_MINUTES = 15;
const OTP_TTL_MINUTES = 10;
const OTP_RESEND_SECONDS = 60;
const OTP_MAX_PER_HOUR = 5;
/** Refresh lifetime when "keep me signed in" is unticked. */
const SHORT_REFRESH_SECONDS = 12 * 3600;
/** Compared against for unknown accounts so response timing doesn't reveal which accounts exist. */
const DUMMY_PASSWORD_HASH = bcrypt.hashSync(crypto.randomBytes(16).toString('hex'), 12);

const PURPOSE_MAP: Record<OtpRequestPurpose, OtpPurpose> = {
  LOGIN: OtpPurpose.LOGIN_2FA,
  VERIFY: OtpPurpose.REGISTRATION,
  RESET: OtpPurpose.PASSWORD_RESET,
};

export interface IssuedSession {
  accessToken: string;
  expiresIn: number;
  refreshToken: string;
  refreshMaxAgeSeconds: number;
  persistent: boolean;
  user: AuthUserView;
}

export interface AuthUserView {
  id: string;
  name: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string | null;
  role: PlatformRole;
  status: UserStatus;
  emailVerified: boolean;
  phoneVerified: boolean;
  avatarUrl: string | null;
  organizationId: string | null;
  organizationName: string | null;
}

export interface SessionOptions {
  /** Set for admin-console sign-ins: only platform staff roles may start a session. */
  requireAdminRole?: boolean;
}

export interface RequestContext {
  ipAddress?: string;
  userAgent?: string;
}

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly config: AppConfigService,
    private readonly notifications: NotificationsService,
  ) {}

  findAll(): string {
    return 'Auth service initialized';
  }

  // ==========================================================================
  // Registration & login
  // ==========================================================================

  async register(dto: RegisterDto, ctx: RequestContext) {
    const existing = await this.prisma.user.findUnique({ where: { email: dto.email }, select: { id: true } });
    if (existing) {
      throw new ConflictException('An account with this email already exists. Log in or reset your password.');
    }

    const phone = normalizePhone(dto.mobile);
    const phoneTaken = await this.prisma.user.findFirst({
      where: { phone: { in: phoneLookupVariants(dto.mobile) }, deletedAt: null },
      select: { id: true },
    });
    if (phoneTaken) {
      throw new ConflictException('This mobile number is already linked to another account.');
    }

    const [firstName, ...rest] = dto.fullName.split(/\s+/);
    const user = await this.prisma.user.create({
      data: {
        email: dto.email,
        phone,
        passwordHash: await bcrypt.hash(dto.password, 12),
        firstName: firstName.slice(0, 100),
        lastName: (rest.join(' ') || '-').slice(0, 100),
        platformRole: dto.accountType === 'DISTRIBUTOR' ? PlatformRole.DISTRIBUTOR_ADMIN : PlatformRole.CONSUMER,
        status: UserStatus.ACTIVE,
      },
    });

    const otp = await this.issueOtp(dto.email, OtpPurpose.REGISTRATION);
    const session = await this.createSession(user, dto.rememberMe ?? true, ctx);
    return { session, verification: { identifier: dto.email, ...otp } };
  }

  async login(dto: LoginDto, ctx: RequestContext, opts: SessionOptions = {}): Promise<IssuedSession> {
    const key = normalizeIdentifier(dto.identifier);
    await this.assertNotLocked(key);

    const user = await this.findUserByIdentifier(dto.identifier);
    const ok = await bcrypt.compare(dto.password, user?.passwordHash || DUMMY_PASSWORD_HASH);

    if (!user || !ok) {
      await this.recordFailedLogin(key);
      throw new UnauthorizedException('Incorrect email/mobile or password.');
    }

    this.assertUserCanSignIn(user, opts);
    await this.prisma.loginThrottle.deleteMany({ where: { identifier: key } });
    return this.createSession(user, dto.rememberMe ?? true, ctx);
  }

  // ==========================================================================
  // OTP: login, verification, password reset
  // ==========================================================================

  /**
   * Always answers the same way whether or not the account exists, so the endpoint can't be used to
   * discover registered emails or numbers. In non-production the code is returned for testing.
   */
  async requestOtp(dto: RequestOtpDto): Promise<{
    sent: boolean;
    message: string;
    expiresInSeconds: number;
    resendAfterSeconds: number;
    devCode?: string;
  }> {
    const purpose = PURPOSE_MAP[dto.purpose];
    const user = await this.findUserByIdentifier(dto.identifier);

    const generic = {
      sent: true,
      message: 'If an account matches, a 6-digit code has been sent. It is valid for 10 minutes.',
      expiresInSeconds: OTP_TTL_MINUTES * 60,
      resendAfterSeconds: OTP_RESEND_SECONDS,
    };

    if (!user || user.deletedAt) return generic;

    const otp = await this.issueOtp(dto.identifier, purpose, user.id);
    return otp.devCode ? { ...generic, devCode: otp.devCode } : generic;
  }

  async loginWithOtp(dto: VerifyOtpDto, ctx: RequestContext, opts: SessionOptions = {}): Promise<IssuedSession> {
    const user = await this.findUserByIdentifier(dto.identifier);
    await this.consumeOtp(dto.identifier, OtpPurpose.LOGIN_2FA, dto.code);
    if (!user) throw new BadRequestException('That code is incorrect or has expired.');

    this.assertUserCanSignIn(user, opts);
    // A correct OTP proves ownership of that channel.
    const verified = await this.prisma.user.update({
      where: { id: user.id },
      data: isEmailIdentifier(dto.identifier) ? { emailVerified: true } : { phoneVerified: true },
    });
    return this.createSession(verified, dto.rememberMe ?? true, ctx);
  }

  async verifyContact(dto: VerifyOtpDto) {
    const user = await this.findUserByIdentifier(dto.identifier);
    await this.consumeOtp(dto.identifier, OtpPurpose.REGISTRATION, dto.code);
    if (!user) throw new BadRequestException('That code is incorrect or has expired.');

    const updated = await this.prisma.user.update({
      where: { id: user.id },
      data: isEmailIdentifier(dto.identifier) ? { emailVerified: true } : { phoneVerified: true },
    });
    return { verified: true, user: await this.toUserView(updated) };
  }

  async resetPassword(dto: ResetPasswordDto) {
    const user = await this.findUserByIdentifier(dto.identifier);
    await this.consumeOtp(dto.identifier, OtpPurpose.PASSWORD_RESET, dto.code);
    if (!user) throw new BadRequestException('That code is incorrect or has expired.');

    await this.prisma.$transaction([
      this.prisma.user.update({
        where: { id: user.id },
        data: {
          passwordHash: await bcrypt.hash(dto.newPassword, 12),
          ...(isEmailIdentifier(dto.identifier) ? { emailVerified: true } : { phoneVerified: true }),
        },
      }),
      // Signing out everywhere is the safe default after a reset.
      this.prisma.userSession.updateMany({ where: { userId: user.id, isActive: true }, data: { isActive: false } }),
      this.prisma.refreshToken.updateMany({ where: { session: { userId: user.id } }, data: { isRevoked: true } }),
      this.prisma.loginThrottle.deleteMany({ where: { identifier: normalizeIdentifier(dto.identifier) } }),
    ]);

    return { success: true, message: 'Password updated. Please log in with your new password.' };
  }

  // ==========================================================================
  // Sessions: refresh rotation, logout, profile
  // ==========================================================================

  async refresh(rawToken: string | undefined, ctx: RequestContext, opts: SessionOptions = {}): Promise<IssuedSession> {
    if (!rawToken) throw new UnauthorizedException('Your session has expired. Please log in again.');

    const record = await this.prisma.refreshToken.findFirst({
      where: { tokenHash: sha256Hex(rawToken) },
      include: { session: { include: { user: true } } },
    });

    if (!record) throw new UnauthorizedException('Your session has expired. Please log in again.');

    if (record.isUsed || record.isRevoked) {
      // A rotated token was presented again: treat the whole family as stolen.
      this.logger.warn(`Refresh token reuse detected for session ${record.sessionId}; revoking family ${record.familyId}`);
      await this.prisma.$transaction([
        this.prisma.refreshToken.updateMany({ where: { familyId: record.familyId }, data: { isRevoked: true } }),
        this.prisma.userSession.update({ where: { id: record.sessionId }, data: { isActive: false } }),
      ]);
      throw new UnauthorizedException('Your session has expired. Please log in again.');
    }

    if (record.expiresAt <= new Date() || !record.session.isActive) {
      throw new UnauthorizedException('Your session has expired. Please log in again.');
    }

    const user = record.session.user;
    this.assertUserCanSignIn(user, opts);

    const persistent = record.expiresAt.getTime() - record.createdAt.getTime() > SHORT_REFRESH_SECONDS * 1000;
    const refreshSeconds = persistent ? this.refreshTtlSeconds() : SHORT_REFRESH_SECONDS;
    const nextRaw = crypto.randomBytes(32).toString('base64url');

    await this.prisma.$transaction([
      this.prisma.refreshToken.update({ where: { id: record.id }, data: { isUsed: true } }),
      this.prisma.refreshToken.create({
        data: {
          sessionId: record.sessionId,
          familyId: record.familyId,
          tokenHash: sha256Hex(nextRaw),
          expiresAt: new Date(Date.now() + refreshSeconds * 1000),
        },
      }),
      this.prisma.userSession.update({
        where: { id: record.sessionId },
        data: { lastActiveAt: new Date(), ipAddress: ctx.ipAddress?.slice(0, 45), userAgent: ctx.userAgent },
      }),
    ]);

    return {
      ...this.signAccess(user, record.sessionId),
      refreshToken: nextRaw,
      refreshMaxAgeSeconds: refreshSeconds,
      persistent,
      user: await this.toUserView(user),
    };
  }

  async logout(rawToken: string | undefined) {
    if (!rawToken) return { success: true };
    const record = await this.prisma.refreshToken.findFirst({ where: { tokenHash: sha256Hex(rawToken) } });
    if (record) {
      await this.prisma.$transaction([
        this.prisma.refreshToken.updateMany({ where: { familyId: record.familyId }, data: { isRevoked: true } }),
        this.prisma.userSession.update({ where: { id: record.sessionId }, data: { isActive: false } }),
      ]);
    }
    return { success: true };
  }

  async me(userId: string, sessionId: string) {
    const [user, session] = await Promise.all([
      this.prisma.user.findUnique({ where: { id: userId } }),
      this.prisma.userSession.findUnique({ where: { id: sessionId }, select: { isActive: true } }),
    ]);
    if (!user || user.deletedAt || !session?.isActive) {
      throw new UnauthorizedException('Your session has expired. Please log in again.');
    }
    return this.toUserView(user);
  }

  async updateProfile(userId: string, sessionId: string, dto: UpdateProfileDto) {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user || user.deletedAt) {
      throw new UnauthorizedException('Your session has expired. Please log in again.');
    }

    const data: { firstName?: string; lastName?: string; phone?: string; phoneVerified?: boolean } = {};

    if (dto.fullName !== undefined) {
      const [firstName, ...rest] = dto.fullName.split(/\s+/).filter(Boolean);
      if (!firstName) throw new BadRequestException('Please enter your name.');
      data.firstName = firstName.slice(0, 100);
      data.lastName = (rest.join(' ') || '-').slice(0, 100);
    }

    if (dto.mobile !== undefined) {
      const phone = normalizePhone(dto.mobile);
      const currentVariants = user.phone ? phoneLookupVariants(user.phone) : [];
      if (!currentVariants.includes(phone) && user.phone !== phone) {
        const taken = await this.prisma.user.findFirst({
          where: { phone: { in: phoneLookupVariants(dto.mobile) }, deletedAt: null, NOT: { id: userId } },
          select: { id: true },
        });
        if (taken) throw new ConflictException('This mobile number is already linked to another account.');
        data.phone = phone;
        data.phoneVerified = false;
      }
    }

    const updated = Object.keys(data).length
      ? await this.prisma.user.update({ where: { id: userId }, data })
      : user;
    return this.toUserView(updated);
  }

  // ==========================================================================
  // Helpers
  // ==========================================================================

  private async findUserByIdentifier(identifier: string): Promise<User | null> {
    const value = identifier.trim();
    if (isEmailIdentifier(value)) {
      return this.prisma.user.findFirst({ where: { email: value.toLowerCase(), deletedAt: null } });
    }
    if (value.replace(/\D/g, '').length < 10) return null;
    return this.prisma.user.findFirst({
      where: { phone: { in: phoneLookupVariants(value) }, deletedAt: null },
      orderBy: { createdAt: 'asc' },
    });
  }

  private assertUserCanSignIn(user: User, opts: SessionOptions = {}) {
    if (user.deletedAt || user.status === UserStatus.DEACTIVATED) {
      throw new ForbiddenException('This account has been closed. Contact support to reopen it.');
    }
    if (user.status === UserStatus.SUSPENDED) {
      throw new ForbiddenException('This account is suspended. Contact support for help.');
    }
    if (opts.requireAdminRole && !ADMIN_CONSOLE_ROLES.includes(user.platformRole)) {
      throw new ForbiddenException('This account does not have access to the operations console.');
    }
  }

  private async assertNotLocked(key: string) {
    const throttle = await this.prisma.loginThrottle.findUnique({ where: { identifier: key } });
    if (throttle?.lockedUntil && throttle.lockedUntil > new Date()) {
      const minutes = Math.ceil((throttle.lockedUntil.getTime() - Date.now()) / 60000);
      throw new HttpException(
        `Too many failed attempts. Try again in ${minutes} minute${minutes === 1 ? '' : 's'}, or log in with an OTP.`,
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }
  }

  private async recordFailedLogin(key: string) {
    const throttle = await this.prisma.loginThrottle.upsert({
      where: { identifier: key },
      create: { identifier: key, failedAttempts: 1 },
      // Counting restarts after a lock has expired.
      update: { failedAttempts: { increment: 1 }, lastFailedAt: new Date() },
    });

    const attempts =
      throttle.lockedUntil && throttle.lockedUntil <= new Date() ? 1 : throttle.failedAttempts;
    await this.prisma.loginThrottle.update({
      where: { identifier: key },
      data:
        attempts >= MAX_FAILED_LOGINS
          ? { failedAttempts: 0, lockedUntil: new Date(Date.now() + LOCK_MINUTES * 60000) }
          : { failedAttempts: attempts, lockedUntil: null },
    });
  }

  private otpHash(identifierKey: string, purpose: OtpPurpose, code: string) {
    return sha256Hex(`${identifierKey}:${purpose}:${code}:${this.config.jwt.secret}`);
  }

  private async issueOtp(identifier: string, purpose: OtpPurpose, userId?: string): Promise<{ devCode?: string }> {
    const key = normalizeIdentifier(identifier);
    const recent = await this.prisma.otpVerification.findMany({
      where: { identifier: key, purpose, createdAt: { gte: new Date(Date.now() - 3600_000) } },
      orderBy: { createdAt: 'desc' },
      select: { createdAt: true },
    });

    if (recent[0] && Date.now() - recent[0].createdAt.getTime() < OTP_RESEND_SECONDS * 1000) {
      throw new HttpException(`Please wait a minute before requesting another code.`, HttpStatus.TOO_MANY_REQUESTS);
    }
    if (recent.length >= OTP_MAX_PER_HOUR) {
      throw new HttpException('Too many codes requested. Try again in an hour.', HttpStatus.TOO_MANY_REQUESTS);
    }

    const code = crypto.randomInt(0, 1_000_000).toString().padStart(6, '0');
    await this.prisma.$transaction([
      // Only the newest code is valid.
      this.prisma.otpVerification.updateMany({ where: { identifier: key, purpose, isConsumed: false }, data: { isConsumed: true } }),
      this.prisma.otpVerification.create({
        data: {
          identifier: key,
          purpose,
          otpHash: this.otpHash(key, purpose, code),
          expiresAt: new Date(Date.now() + OTP_TTL_MINUTES * 60000),
        },
      }),
    ]);

    try {
      if (isEmailIdentifier(key)) {
        await this.notifications.sendEmail({
          to: key,
          userId,
          subject: `Your AyurSetu code: ${code}`,
          html: `<p>Your AyurSetu verification code is <b style="font-size:20px;letter-spacing:3px">${code}</b>.</p><p>It is valid for ${OTP_TTL_MINUTES} minutes. Do not share this code with anyone.</p>`,
          text: `Your AyurSetu verification code is ${code}. Valid for ${OTP_TTL_MINUTES} minutes. Do not share it.`,
          category: 'TRANSACTIONAL',
        });
      } else {
        await this.notifications.sendSms({
          to: key,
          userId,
          templateId: DLT_TEMPLATES.OTP_LOGIN.templateId,
          variables: { otp: code },
          category: 'TRANSACTIONAL',
        });
      }
    } catch (err) {
      this.logger.error(`OTP dispatch failed (${purpose}): ${(err as Error).message}`);
    }

    if (this.config.isProduction) return {};
    this.logger.log(`[DEV] OTP for ${key} (${purpose}): ${code}`);
    return { devCode: code };
  }

  private async consumeOtp(identifier: string, purpose: OtpPurpose, code: string) {
    const key = normalizeIdentifier(identifier);
    const invalid = new BadRequestException('That code is incorrect or has expired.');

    const otp = await this.prisma.otpVerification.findFirst({
      where: { identifier: key, purpose, isConsumed: false, expiresAt: { gt: new Date() } },
      orderBy: { createdAt: 'desc' },
    });
    if (!otp || otp.attemptsRemaining <= 0) throw invalid;

    const expected = Buffer.from(otp.otpHash, 'hex');
    const actual = Buffer.from(this.otpHash(key, purpose, code), 'hex');
    if (expected.length !== actual.length || !crypto.timingSafeEqual(expected, actual)) {
      await this.prisma.otpVerification.update({
        where: { id: otp.id },
        data: { attemptsRemaining: { decrement: 1 }, isConsumed: otp.attemptsRemaining <= 1 },
      });
      throw invalid;
    }

    await this.prisma.otpVerification.update({ where: { id: otp.id }, data: { isConsumed: true } });
  }

  private refreshTtlSeconds() {
    return parseDurationSeconds(this.config.jwt.refreshExpiresIn, 7 * 86400);
  }

  private signAccess(user: User, sessionId: string) {
    const expiresIn = parseDurationSeconds(this.config.jwt.expiresIn, 900);
    const accessToken = signJwt(
      { sub: user.id, email: user.email, role: user.platformRole, sid: sessionId, typ: 'access' },
      this.config.jwt.secret,
      expiresIn,
    );
    return { accessToken, expiresIn };
  }

  private async createSession(user: User, persistent: boolean, ctx: RequestContext): Promise<IssuedSession> {
    const refreshSeconds = persistent ? this.refreshTtlSeconds() : SHORT_REFRESH_SECONDS;
    const raw = crypto.randomBytes(32).toString('base64url');

    const session = await this.prisma.userSession.create({
      data: {
        userId: user.id,
        ipAddress: ctx.ipAddress?.slice(0, 45),
        userAgent: ctx.userAgent,
        refreshTokens: {
          create: {
            familyId: crypto.randomUUID(),
            tokenHash: sha256Hex(raw),
            expiresAt: new Date(Date.now() + refreshSeconds * 1000),
          },
        },
      },
    });

    return {
      ...this.signAccess(user, session.id),
      refreshToken: raw,
      refreshMaxAgeSeconds: refreshSeconds,
      persistent,
      user: await this.toUserView(user),
    };
  }

  private async toUserView(user: User): Promise<AuthUserView> {
    const membership = await this.prisma.organizationMember.findFirst({
      where: { userId: user.id, status: 'ACTIVE' },
      orderBy: { createdAt: 'asc' },
      include: { organization: { select: { id: true, tradeName: true } } },
    });

    return {
      id: user.id,
      name: [user.firstName, user.lastName === '-' ? '' : user.lastName].filter(Boolean).join(' '),
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      phone: user.phone,
      role: user.platformRole,
      status: user.status,
      emailVerified: user.emailVerified,
      phoneVerified: user.phoneVerified,
      avatarUrl: user.avatarUrl,
      organizationId: membership?.organization.id || null,
      organizationName: membership?.organization.tradeName || null,
    };
  }
}

