/** Delete a photo file under public/projects/. Local admin only. */
import { promises as fs } from "fs";
import { adminEnabled, resolvePublicProjectPath } from "@/lib/admin-fs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const json = (b: unknown, s = 200) => Response.json(b, { status: s });

export async function DELETE(req: Request) {
  if (!adminEnabled()) return json({ ok: false, error: "disabled" }, 403);

  let body: { path?: string };
  try {
    body = (await req.json()) as { path?: string };
  } catch {
    return json({ ok: false, error: "bad_json" }, 400);
  }

  const abs = resolvePublicProjectPath(String(body.path ?? ""));
  if (!abs) return json({ ok: false, error: "bad_path" }, 422);

  try {
    await fs.unlink(abs);
  } catch {
    // already gone — treat as success
  }
  return json({ ok: true });
}
