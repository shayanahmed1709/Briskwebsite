import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function getApprovedAdmin() {
  const supabase = await createSupabaseServerClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) return null;

  const { data: profile, error } = await supabase
    .from("profiles")
    .select("role, account_status")
    .eq("id", user.id)
    .maybeSingle();

  if (
    error ||
    profile?.role !== "admin" ||
    profile.account_status !== "approved"
  ) {
    return null;
  }
  return { supabase, user };
}
