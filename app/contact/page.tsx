import type { Metadata } from "next";
import { PageHead } from "@/components/sections/PageHead";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "ติดต่อเรา",
  description: "ขอใบเสนอราคา ปรึกษางานระบบ โทร 089-987-5669 หรือทักไลน์ — บริษัท เอโคเทล โซลูชัน จำกัด ปทุมธานี",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main>
      <PageHead titleKey="contact" />
      <ContactSection />
    </main>
  );
}
