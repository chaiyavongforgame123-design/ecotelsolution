import type { Metadata } from "next";
import { PageHead } from "@/components/sections/PageHead";
import { Services } from "@/components/sections/Services";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = {
  title: "บริการ",
  description: "งานฮาร์ดแวร์และซอฟต์แวร์ครบวงจร — CCTV, ไฟเบอร์ & เครือข่าย, โซลาร์ + ESS, EV Charger, IoT และระบบบริหารอาคาร",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <main>
      <PageHead titleKey="services" />
      <Services />
      <Cta />
    </main>
  );
}
