/**
 * Server-only filesystem helpers for the local admin.
 *
 * SECURITY: writing files only makes sense while running on your own machine
 * (`npm run dev`). On a serverless host the filesystem is read-only anyway, so
 * the admin is disabled in production unless you explicitly set ECOTEL_ADMIN=1.
 * Never set ECOTEL_ADMIN on a public deployment.
 */
import { promises as fs } from "fs";
import path from "path";

export const adminEnabled = (): boolean =>
  process.env.NODE_ENV !== "production" || process.env.ECOTEL_ADMIN === "1";

const ROOT = process.cwd();
export const DATA_FILE = path.join(ROOT, "data", "albums.json");
export const PROJECTS_DIR = path.join(ROOT, "public", "projects");

export async function readAlbumsFile(): Promise<{ albums: unknown[] }> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf8");
    const json = JSON.parse(raw);
    return { albums: Array.isArray(json.albums) ? json.albums : [] };
  } catch {
    return { albums: [] };
  }
}

export async function writeAlbumsFile(albums: unknown[]): Promise<void> {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify({ albums }, null, 2) + "\n", "utf8");
}

/** Slug safe for folder + file names. */
export const safeId = (s: string): string =>
  (s || "")
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60) || "album";

/** Resolve a "/projects/…" public path to an absolute file, blocking traversal. */
export function resolvePublicProjectPath(publicPath: string): string | null {
  if (typeof publicPath !== "string" || !publicPath.startsWith("/projects/")) return null;
  const abs = path.normalize(path.join(ROOT, "public", publicPath.replace(/^\//, "")));
  if (!abs.startsWith(PROJECTS_DIR + path.sep)) return null;
  return abs;
}
