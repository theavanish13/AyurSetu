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

  // 2. Signed-out visitors go to /login. The marker cookie is a UX hint only:
  //    every API call is authorised by the bearer token, which this middleware never sees.
  if (!request.cookies.get("ayursetu_admin_session")?.value) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.search = `?next=${encodeURIComponent(pathname + request.nextUrl.search)}`;
    return NextResponse.redirect(url);
  }

  const userRole =
    request.cookies.get("ayursetu_admin_role")?.value ||
    PlatformRole.SUPER_ADMIN;

  // 3. If the user attempts to access /settings but does not possess SUPER_ADMIN role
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
