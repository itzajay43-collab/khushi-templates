
import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

const COOKIE = "khushi_admin_session";
const MAX_AGE = 60 * 60 * 24 * 7; // 7 days

function secret() {
  return (
    process.env.ADMIN_SECRET ||
    process.env.AUTH_SECRET ||
    "khushi-templates-dev-secret-change-me"
  );
}

export function getAdminCreds() {
  return {
    email: (process.env.ADMIN_EMAIL || "admin@khushi.templates")
      .toLowerCase()
      .trim(),
    password: process.env.ADMIN_PASSWORD || "khushi2026",
  };
}

export function signSession(email: string) {
  const ts = Date.now().toString();
  const normalizedEmail = email.toLowerCase().trim();
  const payload = `${normalizedEmail}.${ts}`;

  const sig = createHmac("sha256", secret())
    .update(payload)
    .digest("hex");

  return Buffer.from(`${payload}.${sig}`).toString("base64url");
}

export function verifySession(
  token: string | undefined | null
): string | null {
  if (!token) return null;

  try {
    const raw = Buffer.from(token, "base64url").toString("utf8");

    // Parse from right to preserve dots in email addresses.
    const sigSeparator = raw.lastIndexOf(".");
    if (sigSeparator === -1) return null;

    const tsSeparator = raw.lastIndexOf(".", sigSeparator - 1);
    if (tsSeparator === -1) return null;

    const email = raw.slice(0, tsSeparator);
    const ts = raw.slice(tsSeparator + 1, sigSeparator);
    const sig = raw.slice(sigSeparator + 1);

    if (!email || !ts || !sig) return null;

    const age = Date.now() - Number(ts);

    if (
      !Number.isFinite(age) ||
      age < 0 ||
      age > MAX_AGE * 1000
    ) {
      return null;
    }

    const expected = createHmac("sha256", secret())
      .update(`${email}.${ts}`)
      .digest("hex");

    const actualBuffer = Buffer.from(sig, "hex");
    const expectedBuffer = Buffer.from(expected, "hex");

    if (
      actualBuffer.length !== expectedBuffer.length ||
      !timingSafeEqual(actualBuffer, expectedBuffer)
    ) {
      return null;
    }

    const { email: adminEmail } = getAdminCreds();

    if (email.toLowerCase() !== adminEmail) {
      return null;
    }

    return email;
  } catch {
    return null;
  }
}

export async function getSessionEmail() {
  const store = await cookies();
  return verifySession(store.get(COOKIE)?.value);
}

export async function requireAdmin() {
  const email = await getSessionEmail();

  if (!email) {
    throw new Error("UNAUTHORIZED");
  }

  return email;
}

export const ADMIN_COOKIE = COOKIE;
export const ADMIN_MAX_AGE = MAX_AGE;
