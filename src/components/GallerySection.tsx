import {useEffect, useState} from 'react';
import {ChevronLeft, ChevronRight, X} from 'lucide-react';
import {GALLERY_ITEMS} from '../data/boutique';
import {ResilientImage} from './ResilientImage';
import {ScrollReveal} from './ScrollReveal';

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeIndex]);

  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  return (
    <section
      id="gallery"
      className="bg-[#F4EFE6] py-24 md:py-32 border-t border-[#E6DAC8] scroll-mt-16"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <p className="text-[12px] tracking-[0.22em] text-[#7A5F38]">
            Editorial Archive
          </p>
          <h2 className="mt-4 font-serif font-light text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.08] text-[#1F1A17]">
            Bridal Gallery
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-[#4E453E]">
            Intimate frames of silk silhouettes, pearl handwork, flowing veils,
            and quiet bridal portraiture.
          </p>
        </ScrollReveal>

        {/* Responsive Masonry-Style Layout */}
        <div className="mt-16 columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {GALLERY_ITEMS.map((item, idx) => (
            <ScrollReveal
              key={item.id}
              delayMs={(idx % 3) * 70}
              className="break-inside-avoid"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="group relative block w-full overflow-hidden bg-[#E5DACA] text-left cursor-pointer"
                aria-label={`Open ${item.title} in gallery viewer`}
              >
                <div className={`${item.aspectClass} w-full overflow-hidden`}>
                  <ResilientImage
                    src={item.image}
                    alt={item.title}
                    className={`h-full w-full object-cover ${
                      item.imagePosition ?? 'object-center'
                    } transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]`}
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1A1512]/80 via-[#1A1512]/35 to-transparent p-6 opacity-95 sm:opacity-0 sm:translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                  <p className="text-[11px] tracking-[0.16em] text-[#E6D3B3]">
                    {item.category}
                  </p>
                  <p className="mt-1 font-serif text-xl text-white">
                    {item.title}
                  </p>
                </div>
              </button>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Full-Screen Editorial Lightbox */}
      {activeItem && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#14100D]/92 backdrop-blur-sm p-4 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setActiveIndex(null)}
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="Close gallery viewer"
            className="absolute top-5 right-5 z-10 inline-flex h-11 w-11 items-center justify-center border border-[#FAF7F2]/25 text-[#FAF7F2] transition-colors hover:border-[#CBB082] hover:text-[#CBB082] cursor-pointer"
          >
            <X className="h-5 w-5" strokeWidth={1.5} />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex(
                (activeIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
              );
            }}
            aria-label="Previous image"
            className="hidden sm:inline-flex absolute left-6 top-1/2 -translate-y-1/2 h-12 w-12 items-center justify-center border border-[#FAF7F2]/25 text-[#FAF7F2] transition-colors hover:border-[#CBB082] hover:text-[#CBB082] cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((activeIndex + 1) % GALLERY_ITEMS.length);
            }}
            aria-label="Next image"
            className="hidden sm:inline-flex absolute right-6 top-1/2 -translate-y-1/2 h-12 w-12 items-center justify-center border border-[#FAF7F2]/25 text-[#FAF7F2] transition-colors hover:border-[#CBB082] hover:text-[#CBB082] cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
          </button>

          <div
            className="flex max-h-[90vh] max-w-4xl flex-col items-center animate-modal-enter"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative overflow-hidden bg-[#1F1A17]">
              <ResilientImage
                src={activeItem.image}
                alt={activeItem.title}
                className="max-h-[72vh] w-auto object-contain"
              />
            </div>
            <div className="mt-5 text-center text-[#FAF7F2] max-w-xl">
              <p className="text-[11px] tracking-[0.2em] text-[#CBB082]">
                {activeItem.category} · {activeIndex + 1} /{' '}
                {GALLERY_ITEMS.length}
              </p>
              <h3 className="mt-1.5 font-serif text-2xl">{activeItem.title}</h3>
              <p className="mt-1.5 text-sm text-[#DDD0C0]">
                {activeItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
