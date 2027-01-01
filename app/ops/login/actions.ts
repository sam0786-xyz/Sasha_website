"use server";

import { redirect } from "next/navigation";
import { signIn, signInConfigured } from "@/lib/auth";

export async function login(formData: FormData) {
  if (!signInConfigured()) redirect("/ops/login?error=setup");
  const ok = await signIn(String(formData.get("email") || ""), String(formData.get("password") || ""));
  redirect(ok ? "/ops" : "/ops/login?error=1");
}
