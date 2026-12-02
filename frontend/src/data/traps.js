export const HONEYPOT_EVENT_ID = 9999
export const BLOCK_MS = 15000

export function isHoneypotEventId(id) {
  return String(id) === String(HONEYPOT_EVENT_ID)
}
