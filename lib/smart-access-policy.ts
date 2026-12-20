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
type AuthIdentity = { provider?: unknown; identity_data?: { email?: unknown } };
type AuthUser = { id?: unknown; email?: unknown; email_confirmed_at?: unknown; app_metadata?: { provider?: unknown }; identities?: AuthIdentity[] };
// Trust only the Auth server's confirmed native identity; role assignment is separate.
export function authorizedNativeAdmin(value: unknown): { id: string; email: string } | null {
  if (!value || typeof value !== "object") return null;
  const user = value as AuthUser;
  if (typeof user.id !== "string" || !/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(user.id)) return null;
  if (typeof user.email !== "string" || user.email.toLowerCase() !== ADMIN_EMAIL || typeof user.email_confirmed_at !== "string" || !user.email_confirmed_at || user.app_metadata?.provider !== "email") return null;
  if (!Array.isArray(user.identities) || !user.identities.some(i => i?.provider === "email" && typeof i.identity_data?.email === "string" && i.identity_data.email.toLowerCase() === ADMIN_EMAIL)) return null;
  return { id: user.id, email: ADMIN_EMAIL };
}
export function adminCredentials(email:unknown,password:unknown):{email:string;password:string}|null{
 if(typeof email!=="string"||email.trim().toLowerCase()!==ADMIN_EMAIL||typeof password!=="string"||password.length<1||password.length>512)return null;
 return {email:ADMIN_EMAIL,password};
}
