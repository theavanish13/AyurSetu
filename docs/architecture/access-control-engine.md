# AyurSetu Architecture – Technical Access Control Engine (RBAC, ABAC & Tenancy)

**Document ID:** `AYU-ENG-001`  
**Version:** 1.0.0  
**Effective Date:** October 2026  
**Status:** Approved  

---

## 1. Engine Architecture & Authentication Flow

AyurSetu enforces a layered, defence-in-depth authorization model combining:
1. **Platform Roles (RBAC):** Global user capabilities (`SUPER_ADMIN`, `COMPLIANCE_OFFICER`, `REGULATORY_CONSULTANT`, `CUSTOMER`).
2. **Organization Roles (Multi-Tenant RBAC):** Scoped capabilities within an enterprise (`SELLER_OWNER`, `SELLER_STAFF`, `DISTRIBUTOR`).
3. **Attribute-Based Access Control (ABAC):** Dynamic resource-level ownership evaluation (e.g. Can only edit case if assigned as lead consultant; can only modify product if owned by active organization).

```mermaid
flowchart TD
    Req[Incoming HTTP Request] --> GlobalGuard[1. JwtAuthGuard<br/>Validate Token Signature & Exp]
    GlobalGuard --> PlatformGuard[2. PlatformRolesGuard<br/>Check @RequirePlatformRoles]
    PlatformGuard --> TenantGuard[3. OrganizationTenantGuard<br/>Extract X-Organization-Id & Membership]
    TenantGuard --> PermGuard[4. PermissionsGuard<br/>Check @RequirePermissions]
    PermGuard --> OwnershipInterceptor[5. ResourceOwnershipInterceptor<br/>Evaluate ABAC Ownership Policy]
    OwnershipInterceptor --> Handler[Route Controller Handler]
```

---

## 2. JWT Security Token Structure

The access token is signed using asymmetric ECDSA (ES256) or HMAC-SHA256:

```typescript
export interface AyurSetuJwtPayload {
  sub: string;                   // User UUID (e.g. "usr_1029384756")
  email: string;                 // User primary email
  platformRole: PlatformRole;    // Global Platform Role enum
  activeOrgId?: string;          // Current active organization UUID
  activeOrgRole?: OrgRole;       // Role inside active organization
  permissions: string[];         // Flattened array of granular permissions
  tokenType: 'ACCESS';           // 'ACCESS' | 'REFRESH'
  tokenVersion: number;          // For family-based revocation
  iss: 'ayursetu-auth-service';
  aud: 'ayursetu-platform';
  iat: number;
  exp: number;                   // 900 seconds (15 minutes)
}
```

---

## 3. NestJS Backend Guard Pipeline

### 3.1 Custom Decorators
```typescript
// apps/api/src/common/decorators/auth.decorators.ts
import { SetMetadata } from '@nestjs/common';
import { PlatformRole, Permission } from '@ayursetu/types';

export const IS_PUBLIC_KEY = 'isPublic';
export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);

export const REQUIRE_PLATFORM_ROLES_KEY = 'requirePlatformRoles';
export const RequirePlatformRoles = (...roles: PlatformRole[]) =>
  SetMetadata(REQUIRE_PLATFORM_ROLES_KEY, roles);

export const REQUIRE_PERMISSIONS_KEY = 'requirePermissions';
export const RequirePermissions = (...permissions: Permission[]) =>
  SetMetadata(REQUIRE_PERMISSIONS_KEY, permissions);
```

### 3.2 Organization Tenant Guard
```typescript
// apps/api/src/common/guards/organization-tenant.guard.ts
@Injectable()
export class OrganizationTenantGuard implements CanActivate {
  constructor(private prisma: PrismaService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const user = request.user;
    if (!user) return false;

    // Optional header for multi-tenant requests
    const orgId = request.headers['x-organization-id'] || user.activeOrgId;
    if (!orgId) return true; // Non-tenant scoped route

    // Validate active membership
    const membership = await this.prisma.organizationMember.findUnique({
      where: {
        userId_organizationId: {
          userId: user.sub,
          organizationId: orgId,
        },
      },
      include: { organization: true },
    });

    if (!membership || membership.status !== 'ACTIVE') {
      throw new ForbiddenException('Invalid or inactive organization context');
    }

    request.organization = membership.organization;
    request.organizationRole = membership.role;
    return true;
  }
}
```

### 3.3 Permissions Guard
```typescript
// apps/api/src/common/guards/permissions.guard.ts
@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredPermissions = this.reflector.getAllAndOverride<Permission[]>(
      REQUIRE_PERMISSIONS_KEY,
      [context.getHandler(), context.getClass()]
    );
    if (!requiredPermissions || requiredPermissions.length === 0) return true;

    const { user } = context.switchToHttp().getRequest();
    if (!user || !user.permissions) return false;

    // Super Admin bypass
    if (user.platformRole === 'SUPER_ADMIN') return true;

    // Ensure all required permissions are present
    return requiredPermissions.every((perm) => user.permissions.includes(perm));
  }
}
```

---

## 4. Frontend Security Gatekeeper & Hooks

### 4.1 Client-side `<Gatekeeper>` Component
```tsx
// apps/web/src/components/shared/Gatekeeper.tsx
'use client';

import React from 'react';
import { useAuthStore } from '@/stores/auth.store';
import { Permission, PlatformRole } from '@ayursetu/types';

interface GatekeeperProps {
  permission?: Permission;
  platformRole?: PlatformRole;
  fallback?: React.ReactNode;
  children: React.ReactNode;
}

export function Gatekeeper({ permission, platformRole, fallback = null, children }: GatekeeperProps) {
  const { user, hasPermission, hasPlatformRole } = useAuthStore();

  if (!user) return <>{fallback}</>;
  if (platformRole && !hasPlatformRole(platformRole)) return <>{fallback}</>;
  if (permission && !hasPermission(permission)) return <>{fallback}</>;

  return <>{children}</>;
}
```

### 4.2 Frontend Permission Hook
```tsx
// apps/web/src/hooks/usePermission.ts
export function usePermission(permission: Permission): boolean {
  const { hasPermission } = useAuthStore();
  return hasPermission(permission);
}
```
