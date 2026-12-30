import { NextResponse } from "next/server";
import { validateEmail, checkRateLimit, readJsonBody } from "@/lib/security";
import { serviceDatabase } from "@/lib/platform/supabase";

export async function POST(request: Request) {
  const parsed = await readJsonBody(request, 4096);
  if (parsed.status !== 200) return NextResponse.json({error: "Invalid or oversized request."}, {status: parsed.status});
  const { email } = (parsed.body as {email?:unknown} | null) ?? {};
  if (typeof email !== "string" || !validateEmail(email.trim())) {
    return NextResponse.json({ error: "Please provide a valid email address." }, { status: 400 });
  }

  const normalized = email.trim().toLowerCase();
  if (!(await checkRateLimit("newsletter:" + normalized))) {
    return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
  }

  const database = serviceDatabase();
  if (database) {
    const { error } = await database.from("newsletter_subscribers").upsert(
      { email: normalized }, { onConflict: "email", ignoreDuplicates: true },
    );
    if (!error) return NextResponse.json({ message: "Successfully subscribed to the newsletter." });
  }
  return NextResponse.json({ error: "Subscriptions are currently unavailable. Please try again later." }, { status: 503 });
}
