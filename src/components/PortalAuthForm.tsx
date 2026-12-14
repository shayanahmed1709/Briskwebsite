"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

export default function PortalAuthForm({ mode }: { mode: "login" | "signup" }) {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    setIsSubmitting(true);
    setMessage("");

    try {
      const supabase = createSupabaseBrowserClient();
      const email = String(data.get("email") ?? "").trim();
      const password = String(data.get("password") ?? "");

      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/auth/callback?next=/portal/pending`,
            data: {
              full_name: String(data.get("full_name") ?? "").trim(),
              company: String(data.get("company") ?? "").trim(),
            },
          },
        });
        if (error) throw error;
        setMessage("Check your email to confirm your account. Access requires BRISK approval.");
        form.reset();
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        router.replace("/portal");
        router.refresh();
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to complete sign-in.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form noValidate onSubmit={submit} className="mt-6 space-y-4">
      {mode === "signup" && (
        <>
          <label className="block font-body text-sm text-brisk-ink">
            Full name
            <input name="full_name" required maxLength={120} autoComplete="name" className="mt-1 w-full rounded-xl border border-brisk-ink/15 px-4 py-3" />
          </label>
          <label className="block font-body text-sm text-brisk-ink">
            Company
            <input name="company" maxLength={160} autoComplete="organization" className="mt-1 w-full rounded-xl border border-brisk-ink/15 px-4 py-3" />
          </label>
        </>
      )}
      <label className="block font-body text-sm text-brisk-ink">
        Email address
        <input name="email" type="email" required maxLength={254} autoComplete="email" className="mt-1 w-full rounded-xl border border-brisk-ink/15 px-4 py-3" />
      </label>
      <label className="block font-body text-sm text-brisk-ink">
        Password
        <input name="password" type="password" required minLength={10} maxLength={128} autoComplete={mode === "login" ? "current-password" : "new-password"} className="mt-1 w-full rounded-xl border border-brisk-ink/15 px-4 py-3" />
      </label>
      <button disabled={isSubmitting} className="rounded-full bg-brisk-ink px-6 py-3 font-body text-sm font-semibold text-white disabled:opacity-60">
        {isSubmitting ? "Please wait..." : mode === "login" ? "Sign in" : "Request client access"}
      </button>
      {message && <p role="status" aria-live="polite" className="text-sm text-brisk-steel">{message}</p>}
    </form>
  );
}
