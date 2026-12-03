import type { SupabaseClient } from "@supabase/supabase-js";

type DeleteUserSiteResult =
  | { ok: true; deletedSiteId: string; title: string }
  | { ok: false; error: string; status: 404 | 500 };

/** Permanently remove a member-owned sales page and its saved child records. */
export async function deleteUserSite(
  supabase: SupabaseClient,
  userId: string,
  siteId: string
): Promise<DeleteUserSiteResult> {
  const { data: site } = await supabase
    .from("sites")
    .select("id, title")
    .eq("id", siteId)
    .eq("user_id", userId)
    .eq("is_template", false)
    .maybeSingle();

  if (!site) {
    return { ok: false, error: "Sales page not found", status: 404 };
  }

  await supabase
    .from("blog_builder_sessions")
    .update({ site_id: null, site_slug: null, deployed: false })
    .eq("user_id", userId)
    .eq("site_id", siteId);

  await supabase.from("site_pins").delete().eq("user_id", userId).eq("site_id", siteId);
  await supabase.from("site_facebook_posts").delete().eq("user_id", userId).eq("site_id", siteId);
  await supabase.from("site_x_threads").delete().eq("user_id", userId).eq("site_id", siteId);
  await supabase.from("site_x_tags").delete().eq("user_id", userId).eq("site_id", siteId);
  await supabase.from("site_recurring_articles").delete().eq("user_id", userId).eq("site_id", siteId);

  const { error } = await supabase.from("sites").delete().eq("id", siteId).eq("user_id", userId);

  if (error) {
    return { ok: false, error: error.message, status: 500 };
  }

  return { ok: true, deletedSiteId: siteId, title: site.title };
}
