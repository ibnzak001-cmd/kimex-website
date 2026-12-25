const encoder = new TextEncoder();

export const COOKIE = "kimex_admin";
export const MAX_AGE = 60 * 60 * 12; // stay signed in for 12 hours

function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function sign(value: string) {
  const secret = process.env.ADMIN_PASSWORD;
  if (!secret) return "";
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    encoder.encode(value),
  );
  return Array.from(new Uint8Array(signature))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

export function passwordMatches(input: string) {
  const password = process.env.ADMIN_PASSWORD;
  return !!password && safeEqual(input, password);
}

export async function createToken() {
  const expires = String(Date.now() + MAX_AGE * 1000);
  return `${expires}.${await sign(expires)}`;
}

export async function isValidToken(token?: string) {
  if (!token) return false;
  const [expires, signature] = token.split(".");
  if (!expires || !signature || Number(expires) < Date.now()) return false;
  const expected = await sign(expires);
  return expected !== "" && safeEqual(expected, signature);
}
