"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { COOKIE, MAX_AGE, createToken, passwordMatches } from "@/lib/session";

export async function login(form: FormData) {
  const password = String(form.get("password") ?? "");

  if (!passwordMatches(password)) {
    await new Promise((resolve) => setTimeout(resolve, 800)); // slows down guessing
    redirect("/admin/login?error=1");
  }

  (await cookies()).set(COOKIE, await createToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/admin",
    maxAge: MAX_AGE,
  });
  redirect("/admin");
}

export async function logout() {
  (await cookies()).delete({ name: COOKIE, path: "/admin" });
  redirect("/admin/login");
}
