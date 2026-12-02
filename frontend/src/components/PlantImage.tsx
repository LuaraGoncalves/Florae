import { ImageOff } from "lucide-react";
import { useState } from "react";

export function PlantImage({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState<string | null>(null);
  if (!src || failed === src) return <div role="img" aria-label={`${alt}: sem foto`} className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-mint to-moss text-leaf/70 ${className}`}><ImageOff aria-hidden="true" className="h-8 w-8" /><span aria-hidden="true" className="text-xs font-medium">Sem foto</span></div>;
  return <img src={src} alt={alt} className={className} loading="lazy" onError={() => setFailed(src)} />;
}
