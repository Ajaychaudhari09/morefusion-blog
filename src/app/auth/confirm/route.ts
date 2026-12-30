import { sessionDatabase } from "@/lib/platform/supabase";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const token = url.searchParams.get("token_hash");
  const database = await sessionDatabase();
  const reply = !token || !database
    ? null
    : await database.auth.verifyOtp({ token_hash: token, type: "email" });

  const destination = new URL("/account", url.origin);
  destination.searchParams.set("confirmation", reply && !reply.error ? "ok" : "failed");
  return new Response(null, {
    status: 303,
    headers: { Location: destination.href, "Cache-Control": "private, no-store", "Referrer-Policy": "no-referrer" },
  });
}
