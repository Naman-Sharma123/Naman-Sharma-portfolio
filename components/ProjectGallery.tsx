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
    <div
      data-cursor-label={linkHref ? "Read Case Study" : undefined}
      className="group relative isolate aspect-[16/10] overflow-hidden bg-beige"
    >
      {images.map((src, index) => (
        <Image
          key={src}
          src={src}
          alt={`${projectName} screenshot ${index + 1} of ${images.length}`}
          fill
          priority={index === 0}
          quality={95}
          sizes="(max-width: 768px) 100vw, 62vw"
          className={`object-cover object-top transition-all duration-700 ease-out group-hover:scale-[1.03] ${
            index === active ? "opacity-100" : "opacity-0"
          }`}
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
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-charcoal/50 to-transparent" />
          <div className="absolute inset-x-3 top-1/2 z-30 flex -translate-y-1/2 items-center justify-between opacity-90 transition-opacity group-hover:opacity-100 sm:inset-x-4">
            <button
              type="button"
              aria-label={`Previous ${projectName} screenshot`}
              onClick={() => change(-1)}
              className="flex h-10 w-10 items-center justify-center bg-charcoal/80 text-white transition-colors hover:bg-cobalt"
            >
              <ArrowLeft size={17} />
            </button>
            <button
              type="button"
              aria-label={`Next ${projectName} screenshot`}
              onClick={() => change(1)}
              className="flex h-10 w-10 items-center justify-center bg-charcoal/80 text-white transition-colors hover:bg-cobalt"
            >
              <ArrowRight size={17} />
            </button>
          </div>
          <span
            aria-live="polite"
            className="absolute bottom-3 right-4 z-30 bg-charcoal/85 px-2.5 py-1 text-xs font-medium text-white"
          >
            {active + 1} / {images.length}
          </span>
        </>
      )}
    </div>
  );
}
