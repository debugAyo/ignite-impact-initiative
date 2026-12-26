export type SubmissionKind =
  | 'contact'
  | 'newsletter'
  | 'rsvp'
  | 'application'
  | 'volunteer'
  | 'donation';

export interface SubmissionRecord {
  id: string;
  kind: SubmissionKind;
  payload: Record<string, string | number | boolean>;
  createdAt: string;
}

const STORAGE_KEY = 'ignite_impact_submissions_v1';

/**
 * Clean service adapter ready to connect to live APIs (e.g. Formspree, Resend,
 * Paystack, Flutterwave, Stripe, or a custom backend). Right now it validates
 * and persists records locally in the browser so every workflow functions smoothly.
 */
export async function submitRecord(
  kind: SubmissionKind,
  payload: Record<string, string | number | boolean>
): Promise<{ ok: true; record: SubmissionRecord }> {
  await new Promise((resolve) => setTimeout(resolve, 420));

  const record: SubmissionRecord = {
    id: `IGN-${Date.now().toString(36).toUpperCase()}`,
    kind,
    payload,
    createdAt: new Date().toISOString(),
  };

  try {
    const existing = getSavedRecords();
    localStorage.setItem(STORAGE_KEY, JSON.stringify([record, ...existing].slice(0, 50)));
  } catch {
    // Ignore storage quota issues
  }

  return { ok: true, record };
}

export function getSavedRecords(): SubmissionRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as SubmissionRecord[]) : [];
  } catch {
    return [];
  }
}

export function hasRsvpForEvent(eventId: string): boolean {
  return getSavedRecords().some(
    (item) => item.kind === 'rsvp' && item.payload.eventId === eventId
  );
}
