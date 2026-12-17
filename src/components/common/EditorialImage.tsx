import Image from "next/image";
import { cn } from "@/lib/utils";

type EditorialImageProps = {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

/**
 * Bloque editorial / galería (patrón 3:2) alineado con el design system:
 * radio rounded-2xl (16px, igual que GlassCard), borde --border-subtle,
 * fondo blanco y sombra suave.
 */
export function EditorialImage({
  src,
  alt,
  className,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw",
  priority = false,
}: EditorialImageProps) {
  return (
    <figure
      className={cn(
        "overflow-hidden rounded-2xl border border-[#d6e3df] bg-white shadow-sm",
        className,
      )}
    >
      <div className="relative aspect-[3/2] w-full overflow-hidden">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover object-top"
        />
      </div>
    </figure>
  );
}
