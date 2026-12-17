import { processSteps } from "@/data/landing";
import { EditorialImage } from "@/components/common/EditorialImage";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StepsProgress } from "@/components/ui/StepsProgress";

export function Process() {
  return (
    <section className="px-4 py-20">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          align="center"
          eyebrow="Metodología"
          title="Cómo funciona"
          description="Una metodología individual: entender tu caso, elegir el tratamiento indicado, trabajar el movimiento y revisar la evolución."
        />

        <div className="mt-20 grid items-center gap-12 md:mt-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <StepsProgress className="mx-auto max-w-3xl lg:mx-0">
            {processSteps.map((step, index) => (
              <li key={step.title}><p className="text-sm font-semibold text-[#0F5366]">{String(index + 1).padStart(2, "0")}</p><h3 className="mt-2 text-2xl font-semibold text-[#073B4C]">{step.title}</h3><p className="mt-3 max-w-[60ch] leading-7 text-[var(--color-muted)]">{step.text}</p></li>
            ))}
          </StepsProgress>
          <EditorialImage
            src="/valoracion-fisioterapia-consulta-chamberi.webp"
            alt="Valoración inicial de fisioterapia en la consulta de Chamberí"
            className="mx-auto w-full max-w-xl"
            sizes="(max-width: 1024px) 100vw, 45vw"
          />
        </div>
      </div>
    </section>
  );
}
