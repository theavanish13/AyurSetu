// AyurSetu bearer-token guard with optional platform-role restriction.
// Usage: @UseGuards(JwtAuthGuard) and optionally @RequirePlatformRoles(PlatformRole.SUPER_ADMIN, ...).

import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  SetMetadata,
  UnauthorizedException,
  createParamDecorator,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { PlatformRole } from '@prisma/client';
import { AppConfigService } from '../../config/app-config.service';
import { AccessTokenPayload, verifyJwt } from './jwt.util';

export const PLATFORM_ROLES_KEY = 'auth:platformRoles';

export const RequirePlatformRoles = (...roles: PlatformRole[]) => SetMetadata(PLATFORM_ROLES_KEY, roles);

/** Platform staff roles allowed into the admin console. */
export const ADMIN_CONSOLE_ROLES: PlatformRole[] = [
  PlatformRole.SUPER_ADMIN,
  PlatformRole.REGULATORY_ADMIN,
  PlatformRole.MARKETPLACE_ADMIN,
  PlatformRole.COMPLIANCE_OFFICER,
  PlatformRole.SENIOR_CONSULTANT,
  PlatformRole.VAIDYA,
];

export interface AuthenticatedUser {
  id: string;
  email: string;
  role: PlatformRole;
  sessionId: string;
}

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly config: AppConfigService,
  ) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const header: string | undefined = request.headers?.authorization;
    const token = header?.startsWith('Bearer ') ? header.slice(7).trim() : undefined;

    const payload: AccessTokenPayload | null = token ? verifyJwt(token, this.config.jwt.secret) : null;
    if (!payload) {
      throw new UnauthorizedException('Your session has expired. Please log in again.');
    }

    const user: AuthenticatedUser = {
      id: payload.sub,
      email: payload.email,
      role: payload.role as PlatformRole,
      sessionId: payload.sid,
    };
    request.user = user;

    const roles = this.reflector.getAllAndOverride<PlatformRole[]>(PLATFORM_ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (roles?.length && !roles.includes(user.role)) {
      throw new ForbiddenException('Your account does not have access to this resource.');
    }
    return true;
  }
}

export const CurrentUser = createParamDecorator(
  (_data: unknown, context: ExecutionContext): AuthenticatedUser | undefined =>
    context.switchToHttp().getRequest().user,
);
