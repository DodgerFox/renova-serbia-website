import { createHash, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { getCookie, setCookie, deleteCookie } from "@tanstack/react-start/server";
import { getSql } from "@/lib/db";

const COOKIE = "nova_admin_session";
const SESSION_DAYS = 7;
const MAX_ATTEMPTS = 5;
const WINDOW_MIN = 15;

function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

function verifyPassword(password: string, stored: string): boolean {
  // stored format: scrypt$salt$hash
  const parts = stored.split("$");
  if (parts.length !== 3 || parts[0] !== "scrypt") return false;
  const salt = Buffer.from(parts[1], "hex");
  const expected = Buffer.from(parts[2], "hex");
  const derived = scryptSync(password, salt, expected.length);
  if (derived.length !== expected.length) return false;
  return timingSafeEqual(derived, expected);
}

export function hashPassword(password: string): string {
  const salt = randomBytes(16);
  const derived = scryptSync(password, salt, 64);
  return `scrypt$${salt.toString("hex")}$${derived.toString("hex")}`;
}

export async function verifyAdminPassword(password: string): Promise<boolean> {
  const stored = process.env.ADMIN_PASSWORD_HASH;
  if (!stored) return false;
  return verifyPassword(password, stored);
}

export async function checkRateLimit(ip: string): Promise<boolean> {
  const sql = await getSql();
  const rows = await sql<{ count: number }>`
    select count(*)::int as count
    from admin_login_attempts
    where ip = ${ip}
      and success = false
      and attempted_at > now() - interval '15 minutes'
  `;
  return (rows[0]?.count ?? 0) < MAX_ATTEMPTS;
}

export async function recordAttempt(ip: string, success: boolean): Promise<void> {
  const sql = await getSql();
  await sql`
    insert into admin_login_attempts (ip, success)
    values (${ip}, ${success})
  `;
}

export async function createSession(ip: string, ua: string): Promise<string> {
  const token = randomBytes(32).toString("hex");
  const tokenHash = hashToken(token);
  const id = randomBytes(16).toString("hex");
  const expires = new Date(Date.now() + SESSION_DAYS * 86400000);
  const sql = await getSql();
  await sql`
    insert into admin_sessions (id, token_hash, expires_at, ip, user_agent)
    values (${id}, ${tokenHash}, ${expires.toISOString()}, ${ip}, ${ua})
  `;
  // Also set via TanStack helper for server functions; the API route sets
  // the header on its own Response (see api.admin.login).
  setCookie(COOKIE, token, {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
    path: "/",
    maxAge: SESSION_DAYS * 86400,
  });
  return token;
}

export async function getSession(): Promise<{ id: string } | null> {
  const token = getCookie(COOKIE);
  if (!token) return null;
  const tokenHash = hashToken(token);
  const sql = await getSql();
  const rows = await sql<{ id: string }>`
    select id from admin_sessions
    where token_hash = ${tokenHash} and expires_at > now()
  `;
  return rows[0] ?? null;
}

export async function destroySession(): Promise<void> {
  const token = getCookie(COOKIE);
  if (token) {
    const tokenHash = hashToken(token);
    const sql = await getSql();
    await sql`delete from admin_sessions where token_hash = ${tokenHash}`;
  }
  deleteCookie(COOKIE, { path: "/" });
}

export async function requireAdmin(): Promise<void> {
  const session = await getSession();
  if (!session) throw new Error("unauthorized");
}
