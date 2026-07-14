/**
 * Lead intake for the quote form.
 *
 * Validates the submission, logs it (visible in Vercel logs as a backup), then
 * forwards it by email to the sales inboxes via FormSubmit (https://formsubmit.co)
 * — a free, no-account form-to-email relay. No API key or sending domain needed.
 *
 * FIRST-TIME SETUP (once): the very first real submission makes FormSubmit send a
 * one-time confirmation email to LEAD_NOTIFY_TO. Click the "Activate" link in that
 * email. Until then, submissions are accepted but not delivered.
 *
 * Recipients default to the two sales addresses but can be overridden via env:
 *   LEAD_NOTIFY_TO   primary recipient (must click the activation link)
 *   LEAD_NOTIFY_CC   comma-separated extra recipients (CC)
 */
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const NOTIFY_TO = process.env.LEAD_NOTIFY_TO || "surakiet.s@ecotelsolution.com";
const NOTIFY_CC = process.env.LEAD_NOTIFY_CC || "boy.x@ecotelsolution.com";

function json(body: unknown, status = 200) {
  return Response.json(body, { status });
}

/** Forward a lead to the sales inboxes via FormSubmit's AJAX endpoint. */
async function forwardLead(lead: { name: string; phone: string; message: string; at: string }): Promise<boolean> {
  const endpoint = `https://formsubmit.co/ajax/${encodeURIComponent(NOTIFY_TO)}`;
  const payload = {
    ชื่อ: lead.name,
    เบอร์ติดต่อ: lead.phone || "—",
    รายละเอียด: lead.message || "—",
    เวลาที่ส่ง: lead.at,
    _subject: `ขอใบเสนอราคาใหม่จากเว็บ${lead.name ? ` – ${lead.name}` : ""}`,
    _template: "table",
    _cc: NOTIFY_CC,
    _captcha: "false",
  };

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10_000);
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    // FormSubmit replies 200 with { success: "true" | true, ... } on accept, and
    // also on the first submission where it queues the activation email.
    const data = (await res.json().catch(() => ({}))) as { success?: unknown };
    return res.ok && (data.success === true || data.success === "true");
  } catch {
    return false;
  } finally {
    clearTimeout(timeout);
  }
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return json({ ok: false, error: "bad_json" }, 400);
  }

  const name = String(body.name ?? "").trim();
  const phone = String(body.phone ?? "").trim();
  const message = String(body.message ?? body.msg ?? "").trim();
  const honeypot = String(body.company_website ?? "").trim();

  // Bots fill the hidden field — accept silently so they don't retry (and don't email).
  if (honeypot) return json({ ok: true });

  if (!name || name.length > 200) return json({ ok: false, error: "name" }, 422);
  if (!phone && !message) return json({ ok: false, error: "contact" }, 422);
  if (message.length > 4000) return json({ ok: false, error: "message" }, 422);

  const lead = {
    name,
    phone,
    message,
    at: new Date().toISOString(),
    ua: req.headers.get("user-agent") ?? "",
  };

  // Serverless-safe backup: structured log, visible in Vercel logs even if email fails.
  console.log("[ecotel-lead]", JSON.stringify(lead));

  const delivered = await forwardLead(lead);
  // On delivery failure, tell the client so it can offer the mailto fallback.
  // The lead is still captured in the log above, so nothing is lost.
  if (!delivered) return json({ ok: false, error: "delivery" }, 502);

  return json({ ok: true });
}
