import { sessionDatabase } from "@/lib/platform/supabase";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const database = await sessionDatabase();
  if (!database || !(await database.auth.getUser()).data.user) return new Response(null, { status: 401 });
  const { id } = await params;
  const { data: file } = await database.from("product_files").select("object_name,filename").eq("id", id).maybeSingle();
  if (!file) return new Response(null, { status: 404 });
  const { data } = await database.storage.from("products").createSignedUrl(file.object_name, 120, { download: file.filename });
  if (!data) return new Response(null, { status: 404 });
  return new Response(null, { status: 302, headers: { Location: data.signedUrl, "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex" } });
}
