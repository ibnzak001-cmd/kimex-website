export function isAdmin(header: string | null) {
  const password = process.env.ADMIN_PASSWORD;
  if (!password || !header?.startsWith("Basic ")) return false;
  try {
    return atob(header.slice(6)) === `admin:${password}`;
  } catch {
    return false;
  }
}
