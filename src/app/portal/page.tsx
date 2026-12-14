import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { createPageMetadata } from "@/lib/metadata";
import PortalSignOutButton from "@/components/PortalSignOutButton";

export const metadata = createPageMetadata({
  title: "Client Portal",
  description: "View your BRISK project updates.",
  path: "/portal",
  robots: { index: false, follow: false },
});

export default async function PortalPage() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/portal/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, account_status, role")
    .eq("id", user.id)
    .maybeSingle();
  if (profile?.account_status !== "approved") redirect("/portal/pending");
  if (profile.role === "admin") redirect("/admin");

  const { data: projects, error } = await supabase
    .from("client_projects")
    .select("id, name, status, summary, next_step, updated_at")
    .order("updated_at", { ascending: false });
  if (error) throw new Error("Unable to load your project information.");

  return (
    <main className="min-h-[70vh] bg-brisk-mist px-6 py-28">
      <section className="mx-auto max-w-5xl">
        <p className="font-body text-xs font-semibold tracking-widest text-brisk-blue">CLIENT PORTAL</p>
        <h1 className="mt-3 text-3xl font-bold text-brisk-ink">Welcome{profile.full_name ? `, ${profile.full_name}` : ""}</h1>
        <div className="mt-4"><PortalSignOutButton /></div>
        <div className="mt-8 grid gap-4">
          {projects?.length ? projects.map((project) => (
            <article key={project.id} className="rounded-2xl border border-brisk-ink/10 bg-white p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xl font-bold text-brisk-ink">{project.name}</h2>
                <span className="rounded-full bg-brisk-cyan/15 px-3 py-1 text-xs font-semibold uppercase text-brisk-ink">{project.status.replace("_", " ")}</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-brisk-steel">{project.summary || "Your project details will appear here."}</p>
              {project.next_step && <p className="mt-4 text-sm text-brisk-ink"><strong>Next step:</strong> {project.next_step}</p>}
              <p className="mt-4 text-xs text-brisk-steel">Updated {new Date(project.updated_at).toLocaleDateString()}</p>
            </article>
          )) : <p className="rounded-2xl bg-white p-6 text-sm text-brisk-steel">No projects are linked to your account yet.</p>}
        </div>
      </section>
    </main>
  );
}
