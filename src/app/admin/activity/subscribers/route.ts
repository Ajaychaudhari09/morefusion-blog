import { studioDatabase } from "@/lib/platform/supabase";

export async function GET() {
  const database = await studioDatabase();
  if (!database) return new Response(null, { status: 401 });
  const columns = ["email,subscribed_at"];
  for (let offset = 0; ; offset += 500) {
    const { data, error } = await database.from("newsletter_subscribers").select("email,subscribed_at")
      .order("email").range(offset, offset + 499);
    if (error) return new Response("Could not export subscribers.", { status: 503 });
    for (const { email, subscribed_at } of data) {
      const safe = /^[=+@-]/.test(email) ? "'" + email : email;
      columns.push('"' + safe.replaceAll('"', '""').replace(/[\r\n]/g, "") + '","' + new Date(subscribed_at).toISOString() + '"');
    }
    if (data.length < 500) break;
  }
  return new Response(columns.join("\r\n") + "\r\n", { headers: {
    "Content-Type": "text/csv; charset=utf-8",
    "Content-Disposition": 'attachment; filename="morefusion-subscribers.csv"',
    "Cache-Control": "private, no-store",
    "X-Robots-Tag": "noindex",
  } });
}
