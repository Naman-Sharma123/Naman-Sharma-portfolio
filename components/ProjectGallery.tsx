"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

export default function ProjectGallery({
  images,
  projectName,
  linkHref,
}: {
  images: string[];
  projectName: string;
  linkHref?: string;
}) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (images.length < 2) return;
    const interval = window.setInterval(() => {
      setActive((current) => (current + 1) % images.length);
    }, 5000);
    return () => window.clearInterval(interval);
  }, [images.length]);

  const change = (direction: -1 | 1) => {
    setActive((current) => (current + direction + images.length) % images.length);
  };

  return (
    <div className="group relative isolate aspect-[2/1] overflow-hidden rounded-xl border border-line bg-ink-soft sm:rounded-2xl">
      {images.map((src, index) => (
        <Image
          key={src}
          src={src}
          alt={`${projectName} screenshot ${index + 1} of ${images.length}`}
          fill
          priority={index === 0}
          sizes="(max-width: 768px) 100vw, 58vw"
          className={`object-cover transition-opacity duration-700 ${index === active ? "opacity-100" : "opacity-0"}`}
          aria-hidden={index !== active}
        />
      ))}

      {linkHref && (
        <Link
          href={linkHref}
          aria-label={`View ${projectName} case study`}
          className="absolute inset-0 z-10"
        />
      )}

      {images.length > 1 && (
        <>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-black/65 to-transparent" />
          <div className="absolute inset-x-3 top-1/2 z-30 flex -translate-y-1/2 items-center justify-between sm:inset-x-4">
            <button
              type="button"
              aria-label={`Previous ${projectName} screenshot`}
              onClick={() => change(-1)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-black/55 text-white backdrop-blur transition-colors hover:bg-black/80 focus-visible:outline"
            >
              <ArrowLeft size={18} />
            </button>
            <button
              type="button"
              aria-label={`Next ${projectName} screenshot`}
              onClick={() => change(1)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-black/55 text-white backdrop-blur transition-colors hover:bg-black/80 focus-visible:outline"
            >
              <ArrowRight size={18} />
            </button>
          </div>
          <span aria-live="polite" className="absolute bottom-3 right-4 z-30 font-mono text-xs text-white/90">
            {active + 1} / {images.length}
          </span>
        </>
      )}
    </div>
  );
}
