export type SupabaseConfig = { url: string; key: string };

/**
 * Reads the public Supabase settings. Returns null when they are missing, so
 * the planner keeps working (without login) instead of crashing, for example
 * on a fresh clone or in CI where no `.env.local` exists.
 */
export function getSupabaseConfig(): SupabaseConfig | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  return url && key ? { url, key } : null;
}
