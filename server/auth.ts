import { SignJWT, jwtVerify } from "jose";
import { dbConfigured } from "./db.js";

const COOKIE = "pp_session";
const MAX_AGE = 60 * 60 * 24 * 30; // 30 days

const secret = () => new TextEncoder().encode(process.env.AUTH_SECRET!);

export async function sessionCookie(userId: string) {
  const token = await new SignJWT({})
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(userId)
    .setIssuedAt()
    .setExpirationTime(`${MAX_AGE}s`)
    .sign(secret());
  return cookie(token, MAX_AGE);
}

export const clearCookie = () => cookie("", 0);

function cookie(value: string, maxAge: number) {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  return `${COOKIE}=${value}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure}`;
}

/** Returns the logged-in user's id, or null. */
export async function userIdFrom(req: Request): Promise<string | null> {
  const raw = req.headers.get("cookie") ?? "";
  const token = raw
    .split(";")
    .map((c) => c.trim())
    .find((c) => c.startsWith(COOKIE + "="))
    ?.slice(COOKIE.length + 1);
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret());
    return payload.sub ?? null;
  } catch {
    return null;
  }
}

export function json(data: unknown, status = 200, headers: Record<string, string> = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store", ...headers },
  });
}

export const error = (code: string, status: number) => json({ error: code }, status);

/** 503 tells the site to run in "this browser only" mode. */
export function notConfigured() {
  return dbConfigured() ? null : error("not_configured", 503);
}

export async function readJson<T>(req: Request, maxBytes = 600_000): Promise<T | null> {
  const text = await req.text();
  if (text.length > maxBytes) return null;
  try {
    return JSON.parse(text) as T;
  } catch {
    return null;
  }
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
