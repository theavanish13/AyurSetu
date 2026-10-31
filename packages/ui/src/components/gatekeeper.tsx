"use client";

import * as React from "react";
import { ShieldAlert, Lock } from "lucide-react";
import { cn } from "@ayursetu/utils";

export type UserRole =
  | "SUPER_ADMIN"
  | "REGULATORY_ADMIN"
  | "MARKETPLACE_ADMIN"
  | "COMPLIANCE_OFFICER"
  | "SENIOR_CONSULTANT"
  | "VAIDYA"
  | "MANUFACTURER_ADMIN"
  | "DISTRIBUTOR_ADMIN"
  | "CONSUMER"
  | string;

export interface GatekeeperContextValue {
  userRole?: UserRole;
  userPermissions?: string[];
  organizationId?: string;
}

const GatekeeperContext = React.createContext<GatekeeperContextValue | null>(
  null,
);

export function GatekeeperProvider({
  userRole,
  userPermissions = [],
  organizationId,
  children,
}: GatekeeperContextValue & { children: React.ReactNode }) {
  const value = React.useMemo(
    () => ({ userRole, userPermissions, organizationId }),
    [userRole, userPermissions, organizationId],
  );

  return (
    <GatekeeperContext.Provider value={value}>
      {children}
    </GatekeeperContext.Provider>
  );
}

export function useGatekeeperContext(): GatekeeperContextValue {
  return React.useContext(GatekeeperContext) ?? {};
}

export interface GatekeeperProps {
  role?: UserRole | UserRole[];
  permission?: string | string[];
  userRole?: UserRole;
  userPermissions?: string[];
  tenantOrgId?: string;
  requiredOrgId?: string;
  requireAll?: boolean;
  fallback?: React.ReactNode;
  children?: React.ReactNode;
}

export function Gatekeeper({
  role,
  permission,
  userRole: propUserRole,
  userPermissions: propUserPermissions,
  tenantOrgId: propTenantOrgId,
  requiredOrgId,
  requireAll = false,
  fallback = null,
  children,
}: GatekeeperProps) {
  const context = useGatekeeperContext();

  const effectiveRole = propUserRole ?? context.userRole;
  const effectivePermissions = propUserPermissions ?? context.userPermissions ?? [];
  const effectiveOrgId = propTenantOrgId ?? context.organizationId;

  // 1. Multi-Tenant Scoping Check
  if (requiredOrgId && effectiveOrgId) {
    if (effectiveOrgId !== requiredOrgId) {
      return <>{fallback}</>;
    }
  }

  // 2. Role-Based Check
  let roleSatisfied = true;
  if (role) {
    const rolesArray = Array.isArray(role) ? role : [role];
    if (!effectiveRole) {
      roleSatisfied = false;
    } else if (requireAll) {
      // Must match all specified roles
      roleSatisfied = rolesArray.every((r) => r === effectiveRole);
    } else {
      // Must match at least one specified role
      roleSatisfied = rolesArray.includes(effectiveRole);
    }
  }

  // 3. Permission-Based Check
  let permissionSatisfied = true;
  if (permission) {
    const permissionsArray = Array.isArray(permission)
      ? permission
      : [permission];
    if (requireAll) {
      permissionSatisfied = permissionsArray.every((p) =>
        effectivePermissions.includes(p),
      );
    } else {
      permissionSatisfied = permissionsArray.some((p) =>
        effectivePermissions.includes(p),
      );
    }
  }

  // Final Decision
  const isAuthorized = roleSatisfied && permissionSatisfied;

  if (!isAuthorized) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}

export function AccessDeniedNotice({
  message = "You do not have the statutory authority to view or execute this action.",
  className,
}: {
  message?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-2.5 p-3 rounded-[8px] bg-[#fef2f2] border border-[#fca5a5] text-xs text-[#7f1d1d] shadow-xs",
        className,
      )}
    >
      <ShieldAlert className="h-4 w-4 shrink-0 text-[#b91c1c]" />
      <span className="font-medium">{message}</span>
      <Lock className="h-3 w-3 ml-auto opacity-60 text-[#7f1d1d]" />
    </div>
  );
}
