import { cookies } from "next/headers";
import jwt from "jsonwebtoken";

export const SESSION_COOKIE = "app_session";
export const SESSION_MAX_AGE_SEC = 60 * 60 * 24 * 7; // 7 days
export const REMEMBER_COOKIE = "remember_user";
export const REMEMBER_MAX_AGE_SEC = 60 * 60 * 24 * 365; // 1 year

type SessionPayload = {
  userId: number | string;
  email: string;
};

export function getSecret(): string {
  const secret = process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET;
  if (!secret) throw new Error("AUTH_SECRET/NEXTAUTH_SECRET is not set");
  return secret;
}

export async function createSessionCookie(payload: SessionPayload) {
  const token = jwt.sign(payload, getSecret(), {
    expiresIn: SESSION_MAX_AGE_SEC,
  });
  const jar = await cookies();
  jar.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE_SEC,
  });
}

export async function clearSessionCookie() {
  const jar = await cookies();
  jar.set(SESSION_COOKIE, "", { httpOnly: true, path: "/", maxAge: 0 });
}

export async function getSession(): Promise<SessionPayload | null> {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  try {
    return jwt.verify(token, getSecret()) as SessionPayload;
  } catch {
    return null;
  }
}

export async function createRememberCookie(payload: SessionPayload) {
  const token = jwt.sign(payload, getSecret(), {
    expiresIn: REMEMBER_MAX_AGE_SEC,
  });
  const jar = await cookies();
  jar.set(REMEMBER_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: REMEMBER_MAX_AGE_SEC,
  });
}

export async function getRememberPayload(): Promise<SessionPayload | null> {
  const jar = await cookies();
  const token = jar.get(REMEMBER_COOKIE)?.value;
  if (!token) return null;
  try {
    return jwt.verify(token, getSecret()) as SessionPayload;
  } catch {
    return null;
  }
}
