import crypto from "crypto";
import { NextRequest } from "next/server";

export const COOKIE_NAME = "admin_session";
const DEFAULT_USERNAME = "admin";
const DEFAULT_PASSWORD = "youyacao2025";

function getSecret(): string {
  return process.env.ADMIN_PASSWORD || DEFAULT_PASSWORD;
}

function getUsername(): string {
  return process.env.ADMIN_USERNAME || DEFAULT_USERNAME;
}

export function getAdminCredentials() {
  return { username: getUsername(), password: getSecret() };
}

function computeToken(): string {
  const secret = getSecret();
  return crypto.createHmac("sha256", secret).update("admin_session").digest("base64url");
}

export function createSessionToken(): string {
  return computeToken();
}

export function verifySessionToken(token: string): boolean {
  return typeof token === "string" && token.length > 0 && token === computeToken();
}

export function isAuthenticatedRequest(request: NextRequest): boolean {
  const token = request.cookies.get(COOKIE_NAME)?.value ?? "";
  return verifySessionToken(token);
}

export function checkCredentials(username: string, password: string): boolean {
  return username === getUsername() && password === getSecret();
}

export function getCookieHeader(): string {
  const token = createSessionToken();
  return `${COOKIE_NAME}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=86400`;
}

export function getClearCookieHeader(): string {
  return `${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`;
}
