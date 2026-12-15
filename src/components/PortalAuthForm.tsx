"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

export default function PortalAuthForm({
  mode,
  nextPath = "/portal",
}: {
  mode: "login" | "signup";
  nextPath?: string;
}) {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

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
        router.replace(nextPath);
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
        <span className="relative mt-1 block">
          <input id="portal-password" name="password" type={showPassword ? "text" : "password"} required minLength={10} maxLength={128} autoComplete={mode === "login" ? "current-password" : "new-password"} className="w-full rounded-xl border border-brisk-ink/15 py-3 pl-4 pr-12" />
          <button
            type="button"
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
            aria-controls="portal-password"
            onClick={() => setShowPassword((visible) => !visible)}
            className="absolute inset-y-0 right-0 inline-flex w-12 items-center justify-center rounded-r-xl text-brisk-steel hover:text-brisk-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-brisk-cyan"
          >
            {showPassword ? (
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                <path d="M3 3l18 18M10.6 10.7a2 2 0 0 0 2.7 2.7M9.9 5.2A10.7 10.7 0 0 1 12 5c5.5 0 9 7 9 7a15.6 15.6 0 0 1-3.1 3.8M6.2 6.2C3.9 7.7 3 12 3 12s3.5 7 9 7a9.8 9.8 0 0 0 3-.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ) : (
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                <path d="M3 12s3.5-7 9-7 9 7 9 7-3.5 7-9 7-9-7-9-7Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                <circle cx="12" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.7" />
              </svg>
            )}
          </button>
        </span>
      </label>
      <button disabled={isSubmitting} className="rounded-full bg-brisk-ink px-6 py-3 font-body text-sm font-semibold text-white disabled:opacity-60">
        {isSubmitting
          ? "Please wait..."
          : mode === "login"
            ? "Sign in"
            : "Request client access"}
      </button>
      {message && <p role="status" aria-live="polite" className="text-sm text-brisk-steel">{message}</p>}
    </form>
  );
}
