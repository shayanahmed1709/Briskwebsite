import { createSupabaseServerClient } from "@/lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const next = request.nextUrl.searchParams.get("next");
  const redirectPath = next?.startsWith("/") && !next.startsWith("//")
    ? next
    : "/portal/pending";

  if (!code) {
    return NextResponse.redirect(new URL("/portal/login?error=confirmation", request.url));
  }

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.exchangeCodeForSession(code);
  if (error) {
    return NextResponse.redirect(new URL("/portal/login?error=confirmation", request.url));
  }

  return NextResponse.redirect(new URL(redirectPath, request.url));
}
