// Pure, server-side policy helpers. No credentials or network calls.
export const ADMIN_EMAIL = "aimindsetdaily@gmail.com";
export function serviceHeaders(key: string): Record<string, string> {
  const headers: Record<string, string> = { apikey: key, "Content-Type": "application/json" };
  // Current Supabase secret keys are not JWTs; only legacy JWT keys use Bearer.
  if (key.startsWith("sb_secret_")) return headers;
  if (/^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(key)) {
    headers.Authorization = "Bearer " + key;
    return headers;
  }
  throw new Error("Invalid server credential format");
}
type AuthIdentity = { provider?: unknown; identity_data?: { email?: unknown; email_verified?: unknown } };
type AuthUser = { id?: unknown; email?: unknown; email_confirmed_at?: unknown; app_metadata?: { provider?: unknown }; identities?: AuthIdentity[] };
export function authorizedGoogleAdmin(value: unknown): { id: string; email: string } | null {
  if (!value || typeof value !== "object") return null;
  const user = value as AuthUser;
  if (typeof user.id !== "string" || !/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(user.id)) return null;
  if (typeof user.email !== "string" || user.email.toLowerCase() !== ADMIN_EMAIL || typeof user.email_confirmed_at !== "string" || !user.email_confirmed_at || user.app_metadata?.provider !== "google") return null;
  if (!Array.isArray(user.identities) || !user.identities.some(i => i?.provider === "google" && typeof i.identity_data?.email === "string" && i.identity_data.email.toLowerCase() === ADMIN_EMAIL && i.identity_data.email_verified === true)) return null;
  return { id: user.id, email: ADMIN_EMAIL };
}
