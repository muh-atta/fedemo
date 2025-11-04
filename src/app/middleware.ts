import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import jwt from "jsonwebtoken";
import {
  REMEMBER_COOKIE,
  SESSION_COOKIE,
  SESSION_MAX_AGE_SEC,
  getSecret,
} from "@/app/lib/session";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const publicPaths = [
    "/login",
    "/register",
    "/api/auth",
    "/_next",
    "/public",
    "/favicon.ico",
  ];
  const isPublic = publicPaths.some(
    (p) => pathname === p || pathname.startsWith(p + "/")
  );
  if (isPublic) {
    return NextResponse.next();
  }

  // Allow if NextAuth session cookie is present
  const nextAuthSession =
    request.cookies.get("__Secure-next-auth.session-token")?.value ||
    request.cookies.get("next-auth.session-token")?.value;
  if (nextAuthSession) {
    return NextResponse.next();
  }

  const sessionToken = request.cookies.get(SESSION_COOKIE)?.value;
  if (sessionToken) {
    try {
      jwt.verify(sessionToken, getSecret());
      return NextResponse.next();
    } catch {}
  }

  // No valid session. Try to restore from remember cookie.
  const rememberToken = request.cookies.get(REMEMBER_COOKIE)?.value;
  if (rememberToken) {
    try {
      const payload = jwt.verify(rememberToken, getSecret()) as any;
      const newSession = jwt.sign(
        { userId: payload.userId, email: payload.email },
        getSecret(),
        { expiresIn: SESSION_MAX_AGE_SEC }
      );
      const response = NextResponse.next();
      response.cookies.set(SESSION_COOKIE, newSession, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: SESSION_MAX_AGE_SEC,
      });
      return response;
    } catch {}
  }

  const url = request.nextUrl.clone();
  url.pathname = "/login";
  url.searchParams.set("next", pathname);
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/:path*"],
};
