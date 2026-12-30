import { io } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  ADMIN_COOKIE,
  createSessionToken,
  digestEqual,
  verifySessionToken,
} from "@/lib/session-token";

export { ADMIN_COOKIE };
const SESSION_MAX_AGE = 60 * 60 * 24 * 7;

export function hasAdminConfig() {
  return Boolean(
    process.env.ADMIN_EMAIL &&
      process.env.ADMIN_PASSWORD &&
      process.env.ADMIN_SESSION_SECRET,
  );
}

export async function isAdminSession() {
  await io();
  const token = (await cookies()).get(ADMIN_COOKIE)?.value;
  return verifySessionToken(process.env.ADMIN_SESSION_SECRET, token);
}

export async function requireAdmin() {
  if (!(await isAdminSession())) {
    redirect("/admin/login");
  }
}

export async function credentialsMatch(email: string, password: string) {
  const expectedEmail = process.env.ADMIN_EMAIL ?? "";
  const expectedPassword = process.env.ADMIN_PASSWORD ?? "";

  const [emailOk, passwordOk] = await Promise.all([
    digestEqual(email.trim().toLowerCase(), expectedEmail.trim().toLowerCase()),
    digestEqual(password, expectedPassword),
  ]);

  return emailOk && passwordOk;
}

export async function createAdminSession() {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret) {
    throw new Error("ADMIN_SESSION_SECRET manquant");
  }

  const token = await createSessionToken(secret, SESSION_MAX_AGE);
  (await cookies()).set(ADMIN_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
}

export async function clearAdminSession() {
  (await cookies()).delete(ADMIN_COOKIE);
}
