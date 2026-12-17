import { NextResponse } from "next/server";
import { getAdminCreds, signSession, ADMIN_COOKIE, ADMIN_MAX_AGE } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();
    const creds = getAdminCreds();
    if (String(email || "").toLowerCase().trim() !== creds.email || String(password || "") !== creds.password) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
    }
    const token = signSession(creds.email);
    const res = NextResponse.json({ ok: true, email: creds.email });
    res.cookies.set(ADMIN_COOKIE, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: ADMIN_MAX_AGE,
    });
    return res;
  } catch {
    return NextResponse.json({ error: "Login failed" }, { status: 500 });
  }
}
