"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

interface ProjectMediaGalleryProps {
  title: string;
  thumbnail?: string;
  gallery?: string[];
}

export default function ProjectMediaGallery({
  title,
  thumbnail,
  gallery = [],
}: ProjectMediaGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const items = gallery.filter(Boolean);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
        return;
      }

      if (event.key === "ArrowLeft") {
        setActiveIndex((current) => {
          if (current === null || items.length === 0) return current;
          return (current - 1 + items.length) % items.length;
        });
        return;
      }

      if (event.key === "ArrowRight") {
        setActiveIndex((current) => {
          if (current === null || items.length === 0) return current;
          return (current + 1) % items.length;
        });
        return;
      }

      if (/^[1-9]$/.test(event.key)) {
        const index = Number(event.key) - 1;
        if (index < items.length) {
          setActiveIndex(index);
        }
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, items.length]);

  const activeImage = activeIndex !== null ? items[activeIndex] : null;

  const closeModal = () => setActiveIndex(null);

  const goToPrevious = () => {
    if (activeIndex === null || items.length === 0) return;
    setActiveIndex((activeIndex - 1 + items.length) % items.length);
  };

  const goToNext = () => {
    if (activeIndex === null || items.length === 0) return;
    setActiveIndex((activeIndex + 1) % items.length);
  };

  return (
    <>
      {thumbnail && (
        <div className="mb-12 flex justify-center">
          <Image
            src={thumbnail}
            alt={title}
            width={1400}
            height={900}
            className="h-auto w-auto max-w-full max-h-[80vh] rounded-xl border border-border bg-surface"
            priority
          />
        </div>
      )}

      {items.length > 0 && (
        <div className="mb-12">
          <h2 className="mb-4 text-2xl font-bold font-mono text-foreground">
            <span className="text-accent"># </span>
            Gallery
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {items.map((image, index) => (
              <button
                key={`${image}-${index}`}
                type="button"
                onClick={() => setActiveIndex(index)}
                className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border bg-surface text-left"
                aria-label={`Ouvrir l'image ${index + 1} de ${items.length}`}
              >
                <Image
                  src={image}
                  alt={`${title} screenshot ${index + 1}`}
                  fill
                  className="object-cover transition-transform duration-300 hover:scale-105"
                />
              </button>
            ))}
          </div>
        </div>
      )}

      {activeImage && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} image viewer`}
          onClick={closeModal}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-6xl flex-col gap-3"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between text-sm font-mono text-white/80">
              <span>
                {activeIndex + 1}/{items.length}
              </span>
              <button
                type="button"
                onClick={closeModal}
                className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/10 px-3 py-2 transition-colors hover:bg-white/20"
              >
                <X size={16} />
                Fermer
              </button>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center">
              <button
                type="button"
                onClick={goToPrevious}
                className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-black/50 p-3 text-white transition-colors hover:bg-black/70"
                aria-label="Image précédente"
              >
                <ChevronLeft size={24} />
              </button>

              <Image
                src={activeImage}
                alt={`${title} screenshot ${activeIndex + 1}`}
                width={1600}
                height={1200}
                className="max-h-[80vh] w-auto max-w-full rounded-xl border border-white/10 bg-surface object-contain"
              />

              <button
                type="button"
                onClick={goToNext}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-black/50 p-3 text-white transition-colors hover:bg-black/70"
                aria-label="Image suivante"
              >
                <ChevronRight size={24} />
              </button>
            </div>

            <p className="text-center font-mono text-xs text-white/70">
              Utilise les flèches gauche/droite ou les touches 1 à {Math.min(items.length, 9)}.
            </p>
          </div>
        </div>
      )}
    </>
  );
}