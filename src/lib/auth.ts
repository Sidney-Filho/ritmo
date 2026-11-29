import { getSupabaseConfig } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

export type CurrentUser = {
  id: string;
  email: string;
  metadata: unknown;
};

/**
 * The signed-in user, or null (also when Supabase is not configured or
 * unreachable). Uses getUser(), which asks the auth server, so the data is
 * fresh and trustworthy. Call it only inside <Suspense>: it reads cookies.
 */
export async function getCurrentUser(): Promise<CurrentUser | null> {
  if (!getSupabaseConfig()) return null;

  try {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.getUser();

    if (error || !data.user) return null;

    return {
      id: data.user.id,
      email: data.user.email ?? "",
      metadata: data.user.user_metadata,
    };
  } catch {
    return null;
  }
}
