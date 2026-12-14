"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import PortalSignOutButton from "@/components/PortalSignOutButton";

type AdminRecord = { id: string; [key: string]: string };

function RecordList({
  title,
  type,
  records,
  statusOptions,
  render,
  onChange,
}: {
  title: string;
  type: "lead" | "booking" | "profile" | "project";
  records: AdminRecord[];
  statusOptions: string[];
  render: (record: AdminRecord) => string[];
  onChange: (type: "lead" | "booking" | "profile" | "project", id: string, status: string) => Promise<void>;
}) {
  return (
    <section className="rounded-2xl border border-brisk-ink/10 bg-white p-5 shadow-sm">
      <h2 className="text-xl font-bold text-brisk-ink">{title} <span className="text-sm font-normal text-brisk-steel">({records.length})</span></h2>
      <div className="mt-4 space-y-3">
        {records.length ? records.map((record) => (
          <article key={record.id} className="rounded-xl bg-brisk-mist p-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0 space-y-1">
                {render(record).map((line, index) => <p key={index} className={`break-words text-sm ${index === 0 ? "font-semibold text-brisk-ink" : "text-brisk-steel"}`}>{line}</p>)}
              </div>
              <select aria-label={`Update status for ${record.id}`} value={record.status} onChange={(event) => void onChange(type, record.id, event.target.value)} className="rounded-lg border border-brisk-ink/15 bg-white px-3 py-2 text-xs">
                {statusOptions.map((option) => <option key={option} value={option}>{option.replace("_", " ")}</option>)}
              </select>
            </div>
          </article>
        )) : <p className="text-sm text-brisk-steel">No records yet.</p>}
      </div>
    </section>
  );
}

export default function AdminDashboard({
  leads,
  bookings,
  profiles,
  subscribers,
  projects,
}: {
  leads: AdminRecord[];
  bookings: AdminRecord[];
  profiles: AdminRecord[];
  subscribers: AdminRecord[];
  projects: AdminRecord[];
}) {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  async function update(type: "lead" | "booking" | "profile" | "project", id: string, status: string) {
    setIsSaving(true);
    setMessage("");
    try {
      const response = await fetch("/api/admin/records", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, id, status }),
      });
      const result = await response.json() as { error?: string };
      if (!response.ok) throw new Error(result.error ?? "Update failed.");
      setMessage("Status updated.");
      router.refresh();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to update this record.");
    } finally {
      setIsSaving(false);
    }
  }

  async function createProject(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    setIsSaving(true);
    setMessage("");
    try {
      const response = await fetch("/api/admin/records", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clientId: data.get("clientId"),
          name: data.get("name"),
          summary: data.get("summary"),
          nextStep: data.get("nextStep"),
        }),
      });
      const result = await response.json() as { error?: string };
      if (!response.ok) throw new Error(result.error ?? "Unable to create project.");
      setMessage("Project added to the client portal.");
      form.reset();
      router.refresh();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to create project.");
    } finally {
      setIsSaving(false);
    }
  }

  async function removeSubscriber(id: string) {
    setIsSaving(true);
    setMessage("");
    try {
      const response = await fetch(`/api/admin/records?id=${encodeURIComponent(id)}`, { method: "DELETE" });
      const result = await response.json() as { error?: string };
      if (!response.ok) throw new Error(result.error ?? "Unable to remove this subscriber.");
      setMessage("Subscriber removed.");
      router.refresh();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to remove this subscriber.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="space-y-5">
      {message && <p role="status" className="rounded-xl bg-white p-4 text-sm text-brisk-steel">{isSaving ? "Saving..." : message}</p>}
      <PortalSignOutButton />
      <RecordList title="Contact leads" type="lead" records={leads} statusOptions={["new", "contacted", "qualified", "closed"]} onChange={update} render={(record) => [`${record.name} — ${record.service}`, record.email, record.company, record.details]} />
      <RecordList title="Consultation requests" type="booking" records={bookings} statusOptions={["requested", "confirmed", "declined", "completed"]} onChange={update} render={(record) => [`${record.name} — ${record.preferred_date}`, `${record.preferred_time} · ${record.email}`, record.company, record.details]} />
      <RecordList title="Client access requests" type="profile" records={profiles} statusOptions={["pending", "approved", "suspended"]} onChange={update} render={(record) => [record.full_name || record.email, record.email, record.company, `Account: ${record.account_status}`]} />
      <section className="rounded-2xl border border-brisk-ink/10 bg-white p-5 shadow-sm">
        <h2 className="text-xl font-bold text-brisk-ink">Add a client project</h2>
        <form onSubmit={createProject} className="mt-4 grid gap-3">
          <label className="text-sm text-brisk-ink">Approved client
            <select name="clientId" required className="mt-1 w-full rounded-lg border border-brisk-ink/15 bg-white px-3 py-2">
              <option value="">Select a client</option>
              {profiles.filter((profile) => profile.account_status === "approved").map((profile) => <option key={profile.id} value={profile.id}>{profile.full_name || profile.email} — {profile.email}</option>)}
            </select>
          </label>
          <label className="text-sm text-brisk-ink">Project name<input name="name" required minLength={2} maxLength={160} className="mt-1 w-full rounded-lg border border-brisk-ink/15 px-3 py-2" /></label>
          <label className="text-sm text-brisk-ink">Summary<textarea name="summary" maxLength={2000} rows={3} className="mt-1 w-full rounded-lg border border-brisk-ink/15 px-3 py-2" /></label>
          <label className="text-sm text-brisk-ink">Next step<input name="nextStep" maxLength={500} className="mt-1 w-full rounded-lg border border-brisk-ink/15 px-3 py-2" /></label>
          <button className="justify-self-start rounded-full bg-brisk-ink px-5 py-3 text-sm font-semibold text-white disabled:opacity-60" disabled={isSaving}>Add to client portal</button>
        </form>
        <h3 className="mt-6 font-semibold text-brisk-ink">Current projects ({projects.length})</h3>
        <div className="mt-3"><RecordList title="Project statuses" type="project" records={projects} statusOptions={["planning", "in_progress", "on_hold", "completed"]} onChange={update} render={(project) => {
          const client = profiles.find((profile) => profile.id === project.client_id);
          return [project.name, client?.full_name || client?.email || "Client"];
        }} /></div>
      </section>
      <section className="rounded-2xl border border-brisk-ink/10 bg-white p-5 shadow-sm">
        <h2 className="text-xl font-bold text-brisk-ink">Newsletter subscribers ({subscribers.length})</h2>
        <ul className="mt-4 space-y-2 text-sm text-brisk-steel">{subscribers.map((subscriber) => <li key={subscriber.id} className="flex items-center justify-between gap-3">{subscriber.email}<button type="button" aria-label={`Remove subscriber ${subscriber.email}`} disabled={isSaving} onClick={() => void removeSubscriber(subscriber.id)} className="rounded-full border border-brisk-ink/20 px-3 py-1 text-xs font-semibold text-brisk-ink disabled:opacity-50">Remove</button></li>)}</ul>
      </section>
    </div>
  );
}
