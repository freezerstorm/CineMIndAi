"use client";

import Image from "next/image";
import { useState } from "react";
import { cn, tmdbImage } from "@/lib/utils";

function hashHue(seed: string): number {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) % 360;
  return h;
}

interface BackdropProps {
  path: string;
  alt: string;
  seed: string;
  className?: string;
  priority?: boolean;
}

/** Wide cinematic backdrop with gradient fallback. */
export function Backdrop({ path, alt, seed, className, priority }: BackdropProps) {
  const [failed, setFailed] = useState(false);
  const src = tmdbImage(path, "w1280");
  const hue = hashHue(seed);

  return (
    <div
      className={cn("absolute inset-0", className)}
      style={
        {
          background: `radial-gradient(120% 120% at 70% 0%, hsl(${hue} 60% 20%), hsl(${(hue + 30) % 360} 55% 8%))`,
        } as React.CSSProperties
      }
    >
      {src && !failed && (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="100vw"
          priority={priority}
          className="object-cover"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
