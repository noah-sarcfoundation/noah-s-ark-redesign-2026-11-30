import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";

export type CarouselPhoto = { src: string; alt: string; width: number; height: number };

export function PhotoCarousel({ label, photos }: { label: string; photos: CarouselPhoto[] }) {
  const track = useRef<HTMLDivElement>(null);
  function scroll(direction: 1 | -1) {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: "smooth" });
  }
  return (
    <section aria-roledescription="carousel" aria-label={label} className="bg-ink py-14 text-paper lg:py-20">
      <div className="mx-auto mb-8 flex max-w-[1440px] items-end justify-between gap-6 px-5 lg:px-10">
        <h2 className="font-display text-[clamp(1.8rem,3.5vw,3rem)] leading-none">{label}</h2>
        <div className="flex gap-2">
          <button type="button" onClick={() => scroll(-1)} aria-label="Previous photos" className="grid size-12 place-items-center border border-paper/40 transition-colors hover:bg-paper hover:text-ink focus-visible:outline-2 focus-visible:outline-gold"><ChevronLeft /></button>
          <button type="button" onClick={() => scroll(1)} aria-label="Next photos" className="grid size-12 place-items-center border border-paper/40 transition-colors hover:bg-paper hover:text-ink focus-visible:outline-2 focus-visible:outline-gold"><ChevronRight /></button>
        </div>
      </div>
      <div ref={track} tabIndex={0} aria-label={`${label} — scroll for more photos`} className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-5 pb-4 focus-visible:outline-2 focus-visible:outline-gold lg:px-10 [scrollbar-width:thin]">
        {photos.map((photo, i) => (
          <figure key={photo.src} aria-roledescription="slide" aria-label={`${i + 1} of ${photos.length}`} className="shrink-0 snap-start">
            <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" style={{ aspectRatio: `${photo.width} / ${photo.height}` }} className="h-[300px] w-auto max-w-[85vw] object-cover sm:h-[420px]" />
          </figure>
        ))}
      </div>
    </section>
  );
}
