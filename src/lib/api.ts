/** Thin client for the CAMVORY backend (see /server). Every call fails soft: the site works without it. */
export type EnquiryPayload = { name: string; email: string; organization: string; phone: string; space: string; locations: string; message: string; website: string };

async function request(path: string, init: RequestInit, ms = 6000): Promise<Response> {
  const ctrl = new AbortController();
  const t = window.setTimeout(() => ctrl.abort(), ms);
  try { return await fetch(path, { ...init, signal: ctrl.signal, headers: { "Content-Type": "application/json", ...(init.headers ?? {}) } }); }
  finally { window.clearTimeout(t); }
}

/** Returns the saved enquiry id, or null when the server could not be reached or refused it. */
export async function submitEnquiry(payload: EnquiryPayload, source = "website"): Promise<{ ok: true; id: number | null } | { ok: false; reason: "unreachable" | "invalid" | "limited"; message?: string }> {
  try {
    const res = await request("/api/enquiries", { method: "POST", body: JSON.stringify({ ...payload, source }) });
    if (res.status === 201) { const j = (await res.json().catch(() => ({}))) as { id?: number }; return { ok: true, id: j.id ?? null }; }
    if (res.status === 429) return { ok: false, reason: "limited" };
    if (res.status === 400) { const j = (await res.json().catch(() => ({}))) as { error?: string }; return j.error ? { ok: false, reason: "invalid", message: j.error } : { ok: false, reason: "invalid" }; }
    return { ok: false, reason: "unreachable" };
  } catch { return { ok: false, reason: "unreachable" }; }
}

/** Fire-and-forget, cookie-free analytics event. */
export function trackEvent(type: "page_view" | "cta_click" | "pdf_open" | "enquiry_started", path: string, label = "") {
  try { void request("/api/events", { method: "POST", body: JSON.stringify({ type, path, label }), keepalive: true }, 3000).catch(() => undefined); } catch { /* ignore */ }
}
