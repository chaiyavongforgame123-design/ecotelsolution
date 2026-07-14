/** Save uploaded photos into public/projects/<albumId>/. Local admin only. */
import { promises as fs } from "fs";
import path from "path";
import { adminEnabled, PROJECTS_DIR, safeId } from "@/lib/admin-fs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ALLOWED = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif"]);
const MAX_BYTES = 15 * 1024 * 1024; // 15MB per file

const json = (b: unknown, s = 200) => Response.json(b, { status: s });

export async function POST(req: Request) {
  if (!adminEnabled()) return json({ ok: false, error: "disabled" }, 403);

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return json({ ok: false, error: "bad_form" }, 400);
  }

  const albumId = safeId(String(form.get("albumId") ?? ""));
  const files = form.getAll("files").filter((f): f is File => f instanceof File);
  if (!files.length) return json({ ok: false, error: "no_files" }, 422);

  const dir = path.join(PROJECTS_DIR, albumId);
  await fs.mkdir(dir, { recursive: true });

  const saved: string[] = [];
  for (const file of files) {
    const ext = path.extname(file.name).toLowerCase();
    if (!ALLOWED.has(ext)) continue;
    if (file.size > MAX_BYTES) continue;
    const buf = Buffer.from(await file.arrayBuffer());
    const base = safeId(path.basename(file.name, ext)).slice(0, 40) || "img";
    const name = `${base}-${Date.now().toString(36)}-${saved.length}${ext}`;
    await fs.writeFile(path.join(dir, name), buf);
    saved.push(`/projects/${albumId}/${name}`);
  }

  if (!saved.length) return json({ ok: false, error: "unsupported" }, 422);
  return json({ ok: true, paths: saved });
}
