import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

// ── Route definitions ──────────────────────────────────────────

/**
 * Routes that require an authenticated session.
 * Unauthenticated users hitting these paths are redirected to /login.
 */
const PROTECTED_ROUTES = [
  "/dashboard",
  "/fleet",
  "/drivers",
  "/trips",
  "/maintenance",
  "/fuel",
  "/reports",
  "/analytics",
  "/ai-assistant",
  "/settings",
];

/**
 * Auth routes that authenticated users should NOT see.
 * Authenticated users hitting these paths are redirected to /dashboard.
 */
const AUTH_ROUTES = ["/login", "/signup"];

// ── Helpers ────────────────────────────────────────────────────

function isProtectedRoute(pathname: string): boolean {
  return PROTECTED_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );
}

function isAuthRoute(pathname: string): boolean {
  return AUTH_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );
}

// ── Main middleware function ───────────────────────────────────

export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({
    request,
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );

          response = NextResponse.next({
            request,
          });

          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  // Refresh session — IMPORTANT: use getUser() not getSession()
  // getUser() hits the Supabase Auth server and is tamper-proof.
  // getSession() only reads from the cookie and can be spoofed.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { pathname } = request.nextUrl;

  // ── Guard: unauthenticated user on a protected route ──────
  if (!user && isProtectedRoute(pathname)) {
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = "/login";
    // Preserve the intended destination so we can redirect back after login
    loginUrl.searchParams.set("redirectTo", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // ── Guard: authenticated user on an auth route ────────────
  if (user && isAuthRoute(pathname)) {
    const dashboardUrl = request.nextUrl.clone();
    dashboardUrl.pathname = "/dashboard";
    return NextResponse.redirect(dashboardUrl);
  }

  return response;
}