/**
 * Lead intake for the quote form.
 *
 * Validates + logs the submission (host logs = backup), then emails it to the
 * sales inboxes via the company's OWN SMTP server (Nodemailer). Sending through
 * the same mail host that owns the recipient mailboxes gives reliable, un-filtered
 * internal delivery — no third-party relay, no activation step, branded sender.
 *
 * Required server-side env (set in Netlify + .env.local — NEVER commit SMTP_PASS):
 *   SMTP_HOST   e.g. mailstd-07.zth.netdesignhost.com
 *   SMTP_PORT   465 (SSL) or 587 (STARTTLS)
 *   SMTP_USER   a real mailbox, e.g. boy.x@ecotelsolution.com
 *   SMTP_PASS   that mailbox's password (same one used for webmail login)
 * Optional:
 *   SMTP_SECURE       "true" (default for port 465) | "false"
 *   LEAD_FROM         From address (default = SMTP_USER)
 *   LEAD_NOTIFY_TO    comma-separated recipients (default = both sales inboxes)
 */
import nodemailer from "nodemailer";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SMTP_HOST = process.env.SMTP_HOST || "";
const SMTP_PORT = Number(process.env.SMTP_PORT || 465);
const SMTP_USER = process.env.SMTP_USER || "";
const SMTP_PASS = process.env.SMTP_PASS || "";
const SMTP_SECURE = (process.env.SMTP_SECURE ?? (SMTP_PORT === 465 ? "true" : "false")) === "true";
const LEAD_FROM = process.env.LEAD_FROM || SMTP_USER;
const NOTIFY_TO = (process.env.LEAD_NOTIFY_TO || "boy.x@ecotelsolution.com, surakiet.s@ecotelsolution.com").trim();

const esc = (s: string) => s.replace(/[<>&]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;" }[c] as string));

function json(body: unknown, status = 200) {
  return Response.json(body, { status });
}

/** Email a lead to the sales inboxes via authenticated SMTP. */
async function forwardLead(lead: { name: string; phone: string; message: string; at: string }): Promise<boolean> {
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.error("[ecotel-lead] SMTP not configured — set SMTP_HOST / SMTP_USER / SMTP_PASS");
    return false;
  }

  const rows: [string, string][] = [
    ["ชื่อ", lead.name],
    ["เบอร์ติดต่อ", lead.phone || "—"],
    ["รายละเอียด", lead.message || "—"],
    ["เวลาที่ส่ง", lead.at],
  ];
  const html = `<div style="font-family:system-ui,Segoe UI,Arial,sans-serif;font-size:15px;color:#0a1633">
    <h2 style="margin:0 0 12px">📩 คำขอใบเสนอราคาใหม่จากเว็บไซต์</h2>
    <table style="border-collapse:collapse;width:100%;max-width:560px">
      ${rows.map(([k, v]) => `<tr>
        <td style="padding:8px 12px;border:1px solid #e2e8f2;background:#f7f9fd;font-weight:600;white-space:nowrap">${k}</td>
        <td style="padding:8px 12px;border:1px solid #e2e8f2">${esc(v).replace(/\n/g, "<br>")}</td>
      </tr>`).join("")}
    </table>
  </div>`;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");

  try {
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: SMTP_PORT,
      secure: SMTP_SECURE,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });
    await transporter.sendMail({
      from: `"Ecotel Website" <${LEAD_FROM}>`,
      to: NOTIFY_TO,
      subject: `ขอใบเสนอราคาใหม่จากเว็บ${lead.name ? ` – ${lead.name}` : ""}`,
      html,
      text,
    });
    return true;
  } catch (e) {
    console.error("[ecotel-lead] SMTP send failed:", e);
    return false;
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

  // Serverless-safe backup: structured log, visible in host logs even if email fails.
  console.log("[ecotel-lead]", JSON.stringify(lead));

  const delivered = await forwardLead(lead);
  // On failure, tell the client so it can offer the mailto fallback (lead still logged).
  if (!delivered) return json({ ok: false, error: "delivery" }, 502);

  return json({ ok: true });
}
