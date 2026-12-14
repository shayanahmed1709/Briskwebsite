import { redirect } from "next/navigation";
import AdminDashboard from "@/components/AdminDashboard";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "BRISK Admin",
  description: "Private BRISK administration dashboard.",
  path: "/admin",
  robots: { index: false, follow: false },
});

export default async function AdminPage() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/portal/login");
  const { data: profile } = await supabase
    .from("profiles")
    .select("role, account_status")
    .eq("id", user.id)
    .maybeSingle();
  if (profile?.role !== "admin" || profile.account_status !== "approved") {
    redirect("/portal");
  }

  const [leadsResult, bookingsResult, profilesResult, subscribersResult, projectsResult] = await Promise.all([
    supabase.from("leads").select("id,name,email,phone,company,service,details,status,created_at").order("created_at", { ascending: false }).limit(100),
    supabase.from("bookings").select("id,name,email,phone,company,preferred_date,preferred_time,details,status,created_at").order("created_at", { ascending: false }).limit(100),
    supabase.from("profiles").select("id,email,full_name,company,account_status,created_at").eq("role", "client").order("created_at", { ascending: false }).limit(100),
    supabase.from("newsletter_subscribers").select("id,email,created_at").order("created_at", { ascending: false }).limit(500),
    supabase.from("client_projects").select("id,client_id,name,status,updated_at").order("updated_at", { ascending: false }).limit(200),
  ]);
  if (leadsResult.error || bookingsResult.error || profilesResult.error || subscribersResult.error || projectsResult.error) {
    throw new Error("Unable to load the administrator dashboard.");
  }

  return (
    <main className="min-h-screen bg-brisk-mist px-5 py-28 md:px-10">
      <section className="mx-auto max-w-5xl">
        <p className="font-body text-xs font-semibold tracking-widest text-brisk-blue">PRIVATE ADMINISTRATION</p>
        <h1 className="mt-3 text-3xl font-bold text-brisk-ink">BRISK dashboard</h1>
        <p className="mt-3 text-sm text-brisk-steel">Review leads and booking requests, approve client access, and manage subscriber records.</p>
        <div className="mt-7">
          <AdminDashboard leads={leadsResult.data ?? []} bookings={bookingsResult.data ?? []} profiles={profilesResult.data ?? []} subscribers={subscribersResult.data ?? []} projects={projectsResult.data ?? []} />
        </div>
      </section>
    </main>
  );
}
