import type { Metadata } from "next";
import { PageHead } from "@/components/sections/PageHead";
import { Projects } from "@/components/sections/Projects";
import { Clients } from "@/components/sections/Clients";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = {
  title: "ผลงาน",
  description: "โครงการอ้างอิงงานระบบของเอโคเทล โซลูชัน ครอบคลุม CCTV ไฟเบอร์ โซลาร์ เครือข่าย ตกแต่งภายใน และ EV ทั่วประเทศ",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <main>
      <PageHead titleKey="projects" />
      <Projects />
      <Clients />
      <Cta />
    </main>
  );
}
