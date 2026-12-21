// Fixed, non-sliding visitor access duration. Independent of Super Admin auth.
export const VISITOR_SESSION_SECONDS = 60 * 60;
export const VISITOR_SESSION_MS = VISITOR_SESSION_SECONDS * 1000;

export type VisitorSession = { accepted: true; analytics: boolean; remaining_ms: number };

export function visitorSessionRemaining(value: unknown): number | null {
  if (!value || typeof value !== "object") return null;
  const d = value as Partial<VisitorSession>;
  if (d.accepted !== true || typeof d.remaining_ms !== "number" || !Number.isFinite(d.remaining_ms) || d.remaining_ms <= 0) return null;
  return Math.min(VISITOR_SESSION_MS, Math.floor(d.remaining_ms));
}
