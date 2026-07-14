import type { Metadata } from "next";
import { PageHead } from "@/components/sections/PageHead";
import { Why } from "@/components/sections/Why";
import { About } from "@/components/sections/About";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = {
  title: "เกี่ยวกับเรา",
  description: "บริษัท เอโคเทล โซลูชัน จำกัด — พันธมิตรงานระบบที่ไว้วางใจ ตั้งแต่ฮาร์ดแวร์ถึงซอฟต์แวร์ โดยทีมวิศวกรมืออาชีพ",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main>
      <PageHead titleKey="about" />
      <Why />
      <About />
      <Cta />
    </main>
  );
}
