"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { CATEGORIES, type Album } from "@/lib/albums";

type Status = "idle" | "loading" | "saving" | "saved" | "error";

const newId = () => `alb-${Date.now().toString(36)}`;
const emptyAlbum = (): Album => ({
  id: newId(),
  category: CATEGORIES[0].key,
  title: { th: "อัลบั้มใหม่", en: "New album" },
  meta: { th: "", en: "" },
  images: [],
});

function move<T>(arr: T[], i: number, dir: number): T[] {
  const j = i + dir;
  if (j < 0 || j >= arr.length) return arr;
  const c = [...arr];
  [c[i], c[j]] = [c[j], c[i]];
  return c;
}

const input: React.CSSProperties = {
  width: "100%", fontFamily: "inherit", fontSize: 14, color: "#0a1633",
  background: "#fff", border: "1px solid #d9e1ef", borderRadius: 10, padding: "9px 12px", outline: "none",
};
const label: React.CSSProperties = { fontSize: 12, fontWeight: 600, color: "#5a667e", margin: "0 0 5px" };
const btn = (bg: string, fg = "#fff"): React.CSSProperties => ({
  display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 600,
  background: bg, color: fg, border: "1px solid transparent", borderRadius: 9, padding: "8px 13px", cursor: "pointer",
});
const ghost: React.CSSProperties = { ...btn("#fff", "#2d6bff"), border: "1px solid #cfe0ff" };

export function AdminClient() {
  const [albums, setAlbumsState] = useState<Album[]>([]);
  const [selId, setSelId] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("loading");
  const [uploading, setUploading] = useState(false);
  const albumsRef = useRef<Album[]>([]);
  const fileRef = useRef<HTMLInputElement>(null);

  const setAlbums = (next: Album[]) => { albumsRef.current = next; setAlbumsState(next); };

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/admin/albums");
        const d = await res.json();
        if (d.ok) {
          setAlbums(d.albums as Album[]);
          setSelId((d.albums[0] as Album | undefined)?.id ?? null);
          setStatus("idle");
        } else setStatus("error");
      } catch {
        setStatus("error");
      }
    })();
  }, []);

  async function persist() {
    setStatus("saving");
    try {
      const res = await fetch("/api/admin/albums", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ albums: albumsRef.current }),
      });
      const d = await res.json();
      setStatus(d.ok ? "saved" : "error");
    } catch {
      setStatus("error");
    }
  }
  const saveNext = (next: Album[]) => { setAlbums(next); persist(); };

  const patch = (id: string, fn: (a: Album) => Album) =>
    setAlbums(albumsRef.current.map((a) => (a.id === id ? fn(a) : a)));

  // ---- album ops ----
  const createAlbum = () => {
    const a = emptyAlbum();
    saveNext([...albumsRef.current, a]);
    setSelId(a.id);
  };
  const deleteAlbum = (id: string) => {
    const a = albumsRef.current.find((x) => x.id === id);
    if (!confirm(`ลบอัลบั้ม "${a?.title.th}" และรูปทั้งหมด?`)) return;
    const next = albumsRef.current.filter((x) => x.id !== id);
    saveNext(next);
    a?.images.forEach((img) => deleteFile(img.src));
    if (selId === id) setSelId(next[0]?.id ?? null);
  };
  const reorderAlbum = (id: string, dir: number) => {
    const i = albumsRef.current.findIndex((a) => a.id === id);
    saveNext(move(albumsRef.current, i, dir));
  };

  // ---- image ops ----
  function deleteFile(src: string) {
    if (!src.startsWith("/projects/")) return; // seed images live in /images, keep them
    fetch("/api/admin/file", {
      method: "DELETE",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ path: src }),
    }).catch(() => {});
  }

  async function onUpload(files: FileList | null) {
    if (!files?.length || !selId) return;
    setUploading(true);
    setStatus("saving");
    try {
      const fd = new FormData();
      fd.append("albumId", selId);
      Array.from(files).forEach((f) => fd.append("files", f));
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const d = await res.json();
      if (d.ok) {
        const add = (d.paths as string[]).map((src) => ({ src, caption: { th: "", en: "" } }));
        saveNext(albumsRef.current.map((a) => (a.id === selId ? { ...a, images: [...a.images, ...add] } : a)));
      } else setStatus("error");
    } catch {
      setStatus("error");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  const removeImage = (id: string, idx: number) => {
    const img = albumsRef.current.find((a) => a.id === id)?.images[idx];
    saveNext(albumsRef.current.map((a) => (a.id === id ? { ...a, images: a.images.filter((_, i) => i !== idx) } : a)));
    if (img) deleteFile(img.src);
  };
  const reorderImage = (id: string, idx: number, dir: number) =>
    saveNext(albumsRef.current.map((a) => (a.id === id ? { ...a, images: move(a.images, idx, dir) } : a)));
  const makeCover = (id: string, idx: number) =>
    saveNext(albumsRef.current.map((a) => {
      if (a.id !== id) return a;
      const imgs = [...a.images];
      const [c] = imgs.splice(idx, 1);
      return { ...a, images: [c, ...imgs] };
    }));

  const sel = albums.find((a) => a.id === selId) ?? null;

  const statusText: Record<Status, string> = {
    idle: "พร้อม", loading: "กำลังโหลด…", saving: "กำลังบันทึก…", saved: "บันทึกแล้ว ✓", error: "เกิดข้อผิดพลาด",
  };
  const statusColor: Record<Status, string> = {
    idle: "#7a879f", loading: "#7a879f", saving: "#b7791f", saved: "#1a9e5f", error: "#c0344d",
  };

  return (
    <main style={{ minHeight: "100vh", background: "#eef2f9", color: "#0a1633", fontFamily: "var(--font-body)" }}>
      {/* top bar */}
      <div style={{ position: "sticky", top: 0, zIndex: 10, background: "#0a1e48", color: "#fff", padding: "13px clamp(16px,4vw,32px)", display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ width: 30, height: 30, borderRadius: 9, background: "linear-gradient(140deg,#3b82f6,#0a1f44)", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ width: 11, height: 11, background: "#fff", borderRadius: 2, transform: "rotate(45deg)" }} />
          </span>
          <strong style={{ fontSize: 15 }}>จัดการผลงาน · ECOTEL</strong>
          <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "#7fd3ff", border: "1px solid rgba(127,211,255,.3)", borderRadius: 999, padding: "2px 9px" }}>โหมดเครื่อง</span>
        </div>
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 16 }}>
          <span style={{ fontSize: 13, color: statusColor[status] === "#7a879f" ? "rgba(255,255,255,.7)" : statusColor[status] }}>{statusText[status]}</span>
          <a href="/#projects" target="_blank" rel="noreferrer" style={{ fontSize: 13, color: "#bcd8ff" }}>ดูหน้าเว็บ ↗</a>
        </div>
      </div>

      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "clamp(16px,3vw,28px)", display: "grid", gap: 20, gridTemplateColumns: "minmax(240px,300px) 1fr" }} className="admin-grid">
        {/* sidebar */}
        <aside style={{ background: "#fff", border: "1px solid #e2e8f2", borderRadius: 14, padding: 14, alignSelf: "start" }}>
          <button type="button" onClick={createAlbum} style={{ ...btn("#2d6bff"), width: "100%", justifyContent: "center", marginBottom: 12 }}>
            + สร้างอัลบั้ม
          </button>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {albums.map((a, i) => (
              <div key={a.id} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <button
                  type="button"
                  onClick={() => setSelId(a.id)}
                  style={{
                    flex: 1, textAlign: "left", cursor: "pointer", borderRadius: 9, padding: "9px 11px",
                    border: a.id === selId ? "1px solid #2d6bff" : "1px solid #e6ecf5",
                    background: a.id === selId ? "#eef4ff" : "#fff",
                  }}
                >
                  <div style={{ fontSize: 13.5, fontWeight: 600, color: "#0a1633", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{a.title.th || a.title.en || a.id}</div>
                  <div style={{ fontSize: 11, color: "#7a879f", marginTop: 2 }}>{a.images.length} รูป</div>
                </button>
                <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  <button type="button" onClick={() => reorderAlbum(a.id, -1)} disabled={i === 0} title="เลื่อนขึ้น" style={{ cursor: i === 0 ? "default" : "pointer", opacity: i === 0 ? 0.3 : 1, border: "none", background: "none", fontSize: 12, lineHeight: 1, padding: 2 }}>▲</button>
                  <button type="button" onClick={() => reorderAlbum(a.id, 1)} disabled={i === albums.length - 1} title="เลื่อนลง" style={{ cursor: i === albums.length - 1 ? "default" : "pointer", opacity: i === albums.length - 1 ? 0.3 : 1, border: "none", background: "none", fontSize: 12, lineHeight: 1, padding: 2 }}>▼</button>
                </div>
              </div>
            ))}
            {albums.length === 0 && <p style={{ fontSize: 13, color: "#7a879f" }}>ยังไม่มีอัลบั้ม</p>}
          </div>
        </aside>

        {/* editor */}
        <section style={{ background: "#fff", border: "1px solid #e2e8f2", borderRadius: 14, padding: "clamp(16px,2.4vw,26px)" }}>
          {!sel ? (
            <p style={{ color: "#7a879f" }}>เลือกอัลบั้มทางซ้าย หรือกด “สร้างอัลบั้ม”</p>
          ) : (
            <>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, marginBottom: 18 }}>
                <h2 style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: 20, margin: 0 }}>แก้ไขอัลบั้ม</h2>
                <button type="button" onClick={() => deleteAlbum(sel.id)} style={btn("#fdecef", "#c0344d")}>ลบอัลบั้ม</button>
              </div>

              <div style={{ display: "grid", gap: 14, gridTemplateColumns: "1fr 1fr" }}>
                <div>
                  <p style={label}>ชื่อ (ไทย)</p>
                  <input style={input} value={sel.title.th} onChange={(e) => patch(sel.id, (a) => ({ ...a, title: { ...a.title, th: e.target.value } }))} onBlur={persist} />
                </div>
                <div>
                  <p style={label}>ชื่อ (อังกฤษ)</p>
                  <input style={input} value={sel.title.en} onChange={(e) => patch(sel.id, (a) => ({ ...a, title: { ...a.title, en: e.target.value } }))} onBlur={persist} />
                </div>
                <div>
                  <p style={label}>หมวด</p>
                  <select style={input} value={sel.category} onChange={(e) => { patch(sel.id, (a) => ({ ...a, category: e.target.value })); setTimeout(persist, 0); }}>
                    {CATEGORIES.map((c) => <option key={c.key} value={c.key}>{c.label.th}</option>)}
                  </select>
                </div>
                <div>
                  <p style={label}>คำอธิบายสั้น (ไทย)</p>
                  <input style={input} value={sel.meta.th} onChange={(e) => patch(sel.id, (a) => ({ ...a, meta: { ...a.meta, th: e.target.value } }))} onBlur={persist} placeholder="เช่น โซลาร์ 10kW + แบตเตอรี่ 15kWh" />
                </div>
                <div>
                  <p style={label}>คำอธิบายสั้น (อังกฤษ)</p>
                  <input style={input} value={sel.meta.en} onChange={(e) => patch(sel.id, (a) => ({ ...a, meta: { ...a.meta, en: e.target.value } }))} onBlur={persist} placeholder="e.g. 10kW solar + 15kWh battery" />
                </div>
              </div>

              {/* images */}
              <div style={{ marginTop: 26, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
                <h3 style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: 16, margin: 0 }}>รูปภาพ ({sel.images.length})</h3>
                <div>
                  <input ref={fileRef} type="file" accept="image/*" multiple hidden onChange={(e) => onUpload(e.target.files)} />
                  <button type="button" onClick={() => fileRef.current?.click()} disabled={uploading} style={{ ...btn("#2d6bff"), opacity: uploading ? 0.6 : 1 }}>
                    {uploading ? "กำลังอัปโหลด…" : "+ เพิ่มรูป"}
                  </button>
                </div>
              </div>
              <p style={{ fontSize: 12, color: "#7a879f", margin: "6px 0 0" }}>รูปแรกคือรูปปกอัลบั้ม · ลากลำดับด้วยปุ่ม ◀ ▶</p>

              {sel.images.length === 0 ? (
                <p style={{ color: "#7a879f", fontSize: 13.5, marginTop: 16 }}>ยังไม่มีรูป กด “เพิ่มรูป” เพื่ออัปโหลด</p>
              ) : (
                <div style={{ marginTop: 14, display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fill,minmax(180px,1fr))" }}>
                  {sel.images.map((im, idx) => (
                    <div key={im.src + idx} style={{ border: "1px solid #e6ecf5", borderRadius: 12, overflow: "hidden", background: "#fafcff" }}>
                      <div style={{ position: "relative", height: 118, background: "#0a1e48" }}>
                        <Image src={im.src} alt="" fill sizes="200px" style={{ objectFit: "cover" }} />
                        {idx === 0 && <span style={{ position: "absolute", top: 8, left: 8, fontSize: 10.5, fontWeight: 700, color: "#06122e", background: "#7fd3ff", borderRadius: 6, padding: "3px 8px" }}>ปก</span>}
                      </div>
                      <div style={{ padding: 8, display: "flex", flexWrap: "wrap", gap: 5 }}>
                        <button type="button" onClick={() => reorderImage(sel.id, idx, -1)} disabled={idx === 0} title="ย้ายซ้าย" style={{ ...ghost, padding: "5px 8px", opacity: idx === 0 ? 0.4 : 1 }}>◀</button>
                        <button type="button" onClick={() => reorderImage(sel.id, idx, 1)} disabled={idx === sel.images.length - 1} title="ย้ายขวา" style={{ ...ghost, padding: "5px 8px", opacity: idx === sel.images.length - 1 ? 0.4 : 1 }}>▶</button>
                        {idx !== 0 && <button type="button" onClick={() => makeCover(sel.id, idx)} style={{ ...ghost, padding: "5px 8px" }}>ตั้งเป็นปก</button>}
                        <button type="button" onClick={() => removeImage(sel.id, idx)} style={{ ...btn("#fdecef", "#c0344d"), padding: "5px 8px", marginLeft: "auto" }}>ลบ</button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </section>
      </div>

      <style>{`@media (max-width: 720px){ .admin-grid{ grid-template-columns: 1fr !important; } }`}</style>
    </main>
  );
}
