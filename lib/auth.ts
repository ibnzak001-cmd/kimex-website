import { cookies } from "next/headers";
import { COOKIE, isValidToken } from "@/lib/session";

export async function isAdmin() {
  return isValidToken((await cookies()).get(COOKIE)?.value);
}
