/** Read / write the album manifest (data/albums.json). Local admin only. */
import { adminEnabled, readAlbumsFile, writeAlbumsFile } from "@/lib/admin-fs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const json = (b: unknown, s = 200) => Response.json(b, { status: s });

export async function GET() {
  if (!adminEnabled()) return json({ ok: false, error: "disabled" }, 403);
  const data = await readAlbumsFile();
  return json({ ok: true, albums: data.albums });
}

export async function POST(req: Request) {
  if (!adminEnabled()) return json({ ok: false, error: "disabled" }, 403);

  let body: { albums?: unknown };
  try {
    body = (await req.json()) as { albums?: unknown };
  } catch {
    return json({ ok: false, error: "bad_json" }, 400);
  }

  const albums = body.albums;
  if (!Array.isArray(albums)) return json({ ok: false, error: "shape" }, 422);

  for (const a of albums as Record<string, unknown>[]) {
    if (!a || typeof a.id !== "string" || typeof a.title !== "object" || !Array.isArray(a.images)) {
      return json({ ok: false, error: "album_shape" }, 422);
    }
  }

  await writeAlbumsFile(albums);
  return json({ ok: true });
}
