import type { Art } from "@/content/site";
import { img, srcSet } from "@/lib";
import { CarArt } from "./CarArt";

/** Fotografie responsive WebP (lazy implicit) sau, dacă lipsește, placeholder desenat. */
export function Photo({ name, alt, sizes, art = "hatchback", className = "", imgClassName = "", priority = false, badge = true }: {
  name: string | null; alt: string; sizes: string; art?: Art; className?: string; imgClassName?: string; priority?: boolean; badge?: boolean;
}) {
  if (!name) return <CarArt art={art} label={alt} className={className} />;
  return (
    <div className={`relative overflow-hidden bg-ceata ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={img(name)} srcSet={srcSet(name)} sizes={sizes} alt={alt} width={2000} height={1333}
        loading={priority ? "eager" : "lazy"} decoding={priority ? "sync" : "async"} fetchPriority={priority ? "high" : "auto"}
        className={`h-full w-full object-cover ${imgClassName}`} />
      {badge && <span className="photo-badge">Foto stock · exemplu</span>}
    </div>
  );
}
