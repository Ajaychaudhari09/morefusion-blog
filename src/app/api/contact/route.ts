import { NextResponse } from "next/server";
import { validateEmail, checkRateLimit, readJsonBody } from "@/lib/security";
import { serviceDatabase } from "@/lib/platform/supabase";

export async function POST(request: Request) {
  const parsed = await readJsonBody(request);
  if (parsed.status !== 200) return NextResponse.json({error: "Invalid or oversized request."}, {status: parsed.status});
  const payload = parsed.body as {email?: unknown; message?:unknown} | null;
  const email = typeof payload?.email === "string" ? payload.email.trim().toLowerCase() : "";
  const message = typeof payload?.message === "string" ? payload.message.trim() : "";
  if (!validateEmail(email) || !message || message.length > 5000) {
    return NextResponse.json({ error: "Enter a valid email and a message up to 5000 characters." }, { status: 400 });
  }
  if (!(await checkRateLimit("contact:" + email))) {
    return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
  }
  const database = serviceDatabase();
  if (database) {
    const { error } = await database.from("contact_messages").insert({ email, message });
    if (!error) return NextResponse.json({ message: "Message received." }, { status: 201 });
  }
  return NextResponse.json({ error: "Messages are currently unavailable. Please try again later." }, { status: 503 });
}
