import Image from "next/image";
import { MapPin } from "lucide-react";
import { locationConfig } from "@/lib/constants";
import { Button } from "@/components/ui/Button";
import { buildWhatsappHref } from "@/lib/utils";

export function LocationSection() {
  return (
    <section id="ubicacion" className="px-4 py-20 scroll-mt-28" aria-labelledby="location-title">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-stretch">
        <div className="flex flex-col overflow-hidden rounded-[30px] border border-[#8eb9ca] bg-white text-center shadow-[0_14px_38px_rgba(15,83,102,0.13),0_2px_8px_rgba(15,83,102,0.07)] transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1.5 hover:border-[#1d7898] hover:shadow-[0_24px_52px_rgba(15,83,102,0.23)] motion-reduce:hover:translate-y-0">
          <div className="relative aspect-[3/2] w-full overflow-hidden bg-[#e4efeb]">
            <Image
              src="/gabinete-fisioterapia-chamberi-camilla.webp"
              alt="Gabinete de fisioterapia de la consulta en Chamberí con camilla y zona de valoración"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover object-center"
            />
          </div>
          <div className="flex flex-1 flex-col p-8 md:p-10">
            <span className="mx-auto inline-flex w-fit items-center gap-2 rounded-full bg-[#e6f7f3] px-4 py-2 text-sm font-bold text-[#0F5366]"><MapPin className="size-4" aria-hidden="true" /> Consulta en Chamberí</span>
            <h2 id="location-title" className="mt-6 text-balance text-3xl font-semibold leading-tight text-[#073B4C] md:text-4xl">Consulta independiente dentro del centro Meraki Salud Chamberí</h2>
            <p className="mt-5 leading-8 text-[var(--color-muted)]">Borja atiende con cita previa en esta consulta, situada en el barrio de Almagro.</p>
            <address className="mt-6 not-italic font-semibold leading-7 text-[#073B4C]">Consulta independiente<br />Centro {locationConfig.venueName}<br />{locationConfig.address}<br />{locationConfig.postalCode} {locationConfig.city}</address>
            <div className="mt-8 flex flex-wrap justify-center gap-3 lg:mt-auto lg:pt-8">
              <Button href={buildWhatsappHref("Hola Borja, quiero reservar una sesión en la consulta de Chamberí.")} target="_blank" size="sm">Reservar sesión</Button>
              <Button href={locationConfig.mapsUrl} target="_blank" size="sm" variant="ghost">Abrir mapa</Button>
            </div>
          </div>
        </div>
        <div className="overflow-hidden rounded-[30px] border border-[#8eb9ca] bg-[#e4efeb] shadow-[0_14px_38px_rgba(15,83,102,0.13),0_2px_8px_rgba(15,83,102,0.07)] lg:h-full">
          <iframe title="Mapa interactivo de la consulta en la calle de Caracas, 6, bajo izquierda" src={locationConfig.embedUrl} className="min-h-[360px] w-full lg:h-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
        </div>
      </div>
    </section>
  );
}
