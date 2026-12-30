import { createClient } from "@supabase/supabase-js";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

function configuration() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  return url && key ? { url, key } : null;
}

const request: typeof fetch = (input, init) => fetch(input, { ...init, cache: "no-store" });

export function publicDatabase() {
  const config = configuration();
  return config && createClient(config.url, config.key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { fetch: request },
  });
}

// Only anonymous, read-only catalog requests are cacheable. Never use this
// client for account, Studio, entitlement, or service-role operations.
export function cachedPublicDatabase(tag: "public-articles" | "public-tools") {
  const config = configuration();
  return config && createClient(config.url, config.key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => (init?.method ?? "GET").toUpperCase() === "GET"
        ? fetch(input, { ...init, cache: "force-cache", next: { revalidate: 60, tags: [tag] } })
        : request(input, init),
    },
  });
}

export async function sessionDatabase() {
  const config = configuration();
  if (!config) return null;
  const jar = await cookies();
  return createServerClient(config.url, config.key, {
    global: { fetch: request },
    cookies: {
      getAll: () => jar.getAll(),
      setAll(values) {
        try {
          for (const { name, value, options } of values) jar.set(name, value, options);
        } catch {
          // Server components can read cookies. Actions write refreshed sessions.
        }
      },
    },
  });
}

export async function studioDatabase() {
  const database = await sessionDatabase();
  if (!database) return null;
  const { data: { user } } = await database.auth.getUser();
  if (!user) return null;
  const { data, error } = await database.rpc("is_studio_admin");
  return !error && data === true ? database : null;
}

export function serviceDatabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  return url && key ? createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { fetch: request },
  }) : null;
}
