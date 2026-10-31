import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { PlatformRole } from "@ayursetu/types";

// Routes that require SUPER_ADMIN authority
const SUPER_ADMIN_ONLY_ROUTES = ["/settings"];

// Public routes that bypass authentication checks
const PUBLIC_ROUTES = ["/login", "/api/health"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 1. Allow public routes, static assets, and Next.js internal calls
  if (
    PUBLIC_ROUTES.some((route) => pathname.startsWith(route)) ||
    pathname.startsWith("/_next") ||
    pathname.includes(".") ||
    pathname === "/favicon.ico"
  ) {
    return NextResponse.next();
  }

  // 2. Extract authentication credentials from cookies or headers
  const _token =
    request.cookies.get("ayursetu_admin_token")?.value ||
    request.headers.get("authorization");

  const userRole =
    request.cookies.get("ayursetu_admin_role")?.value ||
    PlatformRole.SUPER_ADMIN;

  // 3. For local development, if no token is present, we allow or redirect to /login
  // If the user attempts to access /settings but does not possess SUPER_ADMIN role
  if (
    SUPER_ADMIN_ONLY_ROUTES.some((route) => pathname.startsWith(route)) &&
    userRole !== PlatformRole.SUPER_ADMIN
  ) {
    const url = request.nextUrl.clone();
    url.pathname = "/";
    return NextResponse.redirect(url);
  }

  // 4. Inject Organization Scope Context Header into the downstream request
  const response = NextResponse.next();
  const orgId = request.cookies.get("ayursetu_admin_org")?.value || "all";
  response.headers.set("X-Organization-Id", orgId);
  response.headers.set("X-Platform-Role", userRole);

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
