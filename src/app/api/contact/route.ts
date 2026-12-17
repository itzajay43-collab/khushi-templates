import { NextResponse } from "next/server";
import { db } from "@/db";
import { contactMessages } from "@/db/schema";

export async function POST(req: Request) {
  try {
    const { name, email, subject, message } = await req.json();
    if (!String(name || "").trim() || !String(message || "").trim()) {
      return NextResponse.json({ error: "Name and message are required" }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || ""))) {
      return NextResponse.json({ error: "Enter a valid email" }, { status: 400 });
    }
    await db.insert(contactMessages).values({
      name: String(name).trim().slice(0, 255),
      email: String(email).trim().slice(0, 255),
      subject: String(subject || "").trim().slice(0, 255),
      message: String(message).trim().slice(0, 5000),
    });
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 });
  }
}
