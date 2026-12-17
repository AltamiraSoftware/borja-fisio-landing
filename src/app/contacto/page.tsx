import type { Metadata } from "next";
import { Header } from "@/components/landing/Header";
import { Footer } from "@/components/landing/Footer";
import { FloatingWhatsApp } from "@/components/landing/FloatingWhatsApp";
import { ContactSection } from "@/components/landing/ContactSection";
import { EditorialImage } from "@/components/common/EditorialImage";

export const metadata: Metadata = { title: "Contacto | Fisioterapia en Madrid", description: "Consulta a Borja Estarellas la disponibilidad de fisioterapia a domicilio en Madrid y la consulta en Chamberí.", alternates: { canonical: "/contacto" } };

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="pt-20">
        <ContactSection headingLevel={1} />
        <section className="px-4 pb-20" aria-label="Consulta en Chamberí">
          <div className="mx-auto max-w-5xl">
            <EditorialImage
              src="/consulta-fisioterapia-meraki-salud-chamberi.webp"
              alt="Consulta independiente de fisioterapia en Meraki Salud Chamberí, Madrid"
              sizes="(max-width: 1024px) 100vw, 1024px"
            />
          </div>
        </section>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
