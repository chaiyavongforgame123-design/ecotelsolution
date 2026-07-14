import type { Metadata } from "next";
import { adminEnabled } from "@/lib/admin-fs";
import { AdminClient } from "@/components/admin/AdminClient";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "จัดการผลงาน",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  if (!adminEnabled()) {
    return (
      <main style={{ minHeight: "70vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 24, textAlign: "center" }}>
        <div>
          <h1 style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: 24 }}>โหมดแอดมินปิดอยู่</h1>
          <p style={{ color: "#56627b", marginTop: 10, lineHeight: 1.7 }}>
            หน้าจัดการผลงานใช้ได้เฉพาะตอนรันบนเครื่องคุณ (<code>npm run dev</code>)<br />
            จากนั้นแก้ไขเสร็จแล้วค่อยเผยแพร่ (deploy) เพื่ออัปเดตเว็บออนไลน์
          </p>
        </div>
      </main>
    );
  }
  return <AdminClient />;
}
