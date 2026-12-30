export function GET(request: Request) {
  const destination = new URL(request.url);
  destination.pathname = "/blog/news/india-renewable-energy-milestone";
  return new Response(null, { status: 301, headers: { Location: destination.pathname + destination.search } });
}
