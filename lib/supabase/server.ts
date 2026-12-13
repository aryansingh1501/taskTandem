import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export async function createClient() {
  const cookieStore = await cookies();
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;

  const cookieAdapter = {
    getAll: () => cookieStore.getAll(),
    setAll(items) {
      try {
        items.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
      } catch {
        // Server components cannot write cookies.
      }
    },
  } satisfies NonNullable<Parameters<typeof createServerClient>[2]["cookies"]>;

  return createServerClient(url, key, { cookies: cookieAdapter });
}
