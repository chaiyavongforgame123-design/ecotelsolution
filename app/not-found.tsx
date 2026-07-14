import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex flex-col items-center justify-center text-center px-6" style={{ minHeight: "100vh", background: "linear-gradient(150deg,#06122e,#122c63)", color: "#fff" }}>
      <div className="font-mono" style={{ fontSize: 13, letterSpacing: ".2em", color: "#7fd3ff" }}>ECOTEL SOLUTION</div>
      <h1 className="font-heading font-bold" style={{ fontSize: "clamp(64px,16vw,140px)", lineHeight: 1, letterSpacing: "-.04em", marginTop: 8 }}>404</h1>
      <p style={{ fontSize: 16, color: "rgba(255,255,255,.8)", marginTop: 8 }}>ไม่พบหน้านี้ · Page not found</p>
      <Link href="/" className="inline-flex items-center gap-2 mt-8 font-semibold rounded-[13px] px-[26px] py-[14px]" style={{ background: "#fff", color: "#0a1633" }}>
        กลับหน้าแรก / Back home
      </Link>
    </main>
  );
}
