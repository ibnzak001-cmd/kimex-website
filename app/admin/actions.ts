"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { sql } from "@/lib/db";
import { isAdmin } from "@/lib/auth";

export async function updateStatus(form: FormData) {
  if (!isAdmin((await headers()).get("authorization")))
    throw new Error("Unauthorized");

  const id = Number(form.get("id"));
  const status = String(form.get("status"));
  if (
    !Number.isInteger(id) ||
    !["new", "contacted", "confirmed", "done"].includes(status)
  )
    return;

  await sql`UPDATE bookings SET status = ${status} WHERE id = ${id}`;
  revalidatePath("/admin");
}
