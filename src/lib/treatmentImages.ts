export type TreatmentImage = { src: string; alt: string };

/**
 * Imagen editorial principal por tratamiento/patología (patrón "bloque editorial" 3:2).
 * Reutiliza las fotografías de /public respetando el design system del proyecto.
 */
export const treatmentImages: Record<string, TreatmentImage> = {
  "terapia-manual": {
    src: "/terapia-manual-espalda-contracturas-madrid.webp",
    alt: "Tratamiento de terapia manual y masoterapia de espalda en Madrid",
  },
  contracturas: {
    src: "/terapia-manual-espalda-contracturas-madrid.webp",
    alt: "Tratamiento de terapia manual y masoterapia de espalda en Madrid",
  },
  "dolor-lumbar": {
    src: "/terapia-manual-espalda-contracturas-madrid.webp",
    alt: "Tratamiento de terapia manual y masoterapia de espalda en Madrid",
  },
  "ejercicio-terapeutico": {
    src: "/ejercicio-terapeutico-readaptacion-madrid.webp",
    alt: "Sesión de ejercicio terapéutico y readaptación funcional en Madrid",
  },
  "ecografia-musculoesqueletica": {
    src: "/ecografia-musculoesqueletica-hombro-madrid.webp",
    alt: "Ecografía musculoesquelética de hombro realizada por Borja Estarellas en Madrid",
  },
  "fisioterapia-invasiva-ecoguiada": {
    src: "/ecografia-musculoesqueletica-hombro-madrid.webp",
    alt: "Ecografía musculoesquelética de hombro realizada por Borja Estarellas en Madrid",
  },
  tendinopatias: {
    src: "/ecografia-musculoesqueletica-hombro-madrid.webp",
    alt: "Ecografía musculoesquelética de hombro realizada por Borja Estarellas en Madrid",
  },
  "neuromodulacion-percutanea-ecoguiada": {
    src: "/neuromodulacion-ecoguiada-hombro-madrid.webp",
    alt: "Neuromodulación percutánea ecoguiada de hombro en Madrid",
  },
  "electrolisis-percutanea-ecoguiada": {
    src: "/sala-fisioterapia-ecografo-chamberi.webp",
    alt: "Consulta de fisioterapia equipada con ecógrafo en Chamberí, Madrid",
  },
  "fisioterapia-atm": {
    src: "/gabinete-fisioterapia-chamberi-camilla.webp",
    alt: "Gabinete de fisioterapia en Chamberí con camilla y zona de valoración",
  },
  "puncion-seca": {
    src: "/ecografia-musculoesqueletica-hombro-madrid.webp",
    alt: "Ecografía musculoesquelética de hombro realizada por Borja Estarellas en Madrid",
  },
  "dolor-cervical": {
    src: "/exploracion-cervical-hombro-madrid.webp",
    alt: "Exploración y valoración cervical y de hombro en fisioterapia en Madrid",
  },
  "lesiones-deportivas": {
    src: "/patologias-lesiones-fisioterapia-madrid.webp",
    alt: "Valoración y exploración de lesiones y patologías en fisioterapia en Madrid",
  },
  esguinces: {
    src: "/patologias-lesiones-fisioterapia-madrid.webp",
    alt: "Valoración y exploración de lesiones y patologías en fisioterapia en Madrid",
  },
};

/**
 * Imagen secundaria de apoyo (patrón "bloque editorial" 3:2) para páginas que
 * muestran entorno clínico o equipamiento además de la imagen principal.
 */
export const secondaryTreatmentImages: Record<string, TreatmentImage> = {
  "electrolisis-percutanea-ecoguiada": {
    src: "/neuromodulacion-ecoguiada-hombro-madrid.webp",
    alt: "Neuromodulación percutánea ecoguiada de hombro en Madrid",
  },
};

export function getTreatmentImage(slug: string): TreatmentImage | undefined {
  return treatmentImages[slug];
}

export const getPrimaryTreatmentImage = getTreatmentImage;

export function getSecondaryTreatmentImage(slug: string): TreatmentImage | undefined {
  return secondaryTreatmentImages[slug];
}
