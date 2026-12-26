import Image from "next/image";
import { cn } from "@/shared/utils";

export function ProductPhoto({
  src,
  alt,
  className,
  sizes = "(max-width: 768px) 50vw, 240px",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <div className={cn("il-photo relative overflow-hidden", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        loading={priority ? "eager" : undefined}
        className="object-cover"
      />
    </div>
  );
}
