import {ArrowRight} from 'lucide-react';
import {
  FEATURED_EDITORIAL,
  type BridalProduct,
} from '../data/boutique';
import {ResilientImage} from './ResilientImage';
import {ScrollReveal} from './ScrollReveal';

interface FeaturedEditorialProps {
  products: BridalProduct[];
  onViewProduct: (product: BridalProduct) => void;
  onBookAppointment: () => void;
}

export function FeaturedEditorial({
  products,
  onViewProduct,
  onBookAppointment,
}: FeaturedEditorialProps) {
  return (
    <section className="relative bg-[#F4EFE6] py-24 md:py-32 border-y border-[#E6DAC8]">
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <p className="text-[12px] tracking-[0.22em] text-[#7A5F38]">
            Featured Lookbook
          </p>
          <h2 className="mt-4 font-serif font-light text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.08] text-[#1F1A17]">
            The Art of Bridal Elegance
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-[#4E453E]">
            Three defining silhouettes celebrating airy volume, delicate
            couture needlework, and enduring grace.
          </p>
        </ScrollReveal>

        <div className="mt-20 space-y-24 md:space-y-32">
          {FEATURED_EDITORIAL.map((story) => {
            const linkedProduct = products.find(
              (p) => p.id === story.linkedProductId
            );
            const isImageRight = story.layout === 'right';

            return (
              <ScrollReveal key={story.id}>
                <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-16">
                  {/* Editorial Photograph */}
                  <div
                    className={`lg:col-span-7 ${
                      isImageRight ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div
                      onClick={() =>
                        linkedProduct && onViewProduct(linkedProduct)
                      }
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (
                          linkedProduct &&
                          (e.key === 'Enter' || e.key === ' ')
                        ) {
                          e.preventDefault();
                          onViewProduct(linkedProduct);
                        }
                      }}
                      className="group relative aspect-[4/4.3] w-full overflow-hidden bg-[#E5DACA] cursor-pointer"
                    >
                      <ResilientImage
                        src={story.image}
                        alt={story.title}
                        className={`h-full w-full object-cover ${
                          story.imagePosition ?? 'object-center'
                        } transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]`}
                      />
                    </div>
                  </div>

                  {/* Editorial Narrative */}
                  <div
                    className={`lg:col-span-5 ${
                      isImageRight ? 'lg:order-1 lg:pr-6' : 'lg:order-2 lg:pl-6'
                    }`}
                  >
                    <div className="flex items-center gap-3 text-[12px] tracking-[0.2em] text-[#7A5F38]">
                      <span className="tabular-nums">{story.number}.</span>
                      <span>{story.eyebrow}</span>
                    </div>

                    <h3 className="mt-5 font-serif font-light text-[clamp(2rem,3.4vw,3rem)] leading-[1.12] text-[#1F1A17]">
                      {story.title}
                    </h3>

                    <p className="mt-6 text-[15px] leading-[1.8] text-[#4E453E]">
                      {story.description}
                    </p>

                    <p className="mt-6 pt-5 border-t border-[#DFD2C0] text-[12px] tracking-[0.08em] text-[#6E635A]">
                      {story.detailLine}
                    </p>

                    <div className="mt-8 flex flex-wrap items-center gap-6">
                      {linkedProduct && (
                        <button
                          type="button"
                          onClick={() => onViewProduct(linkedProduct)}
                          className="group/btn inline-flex items-center gap-2.5 text-[12px] tracking-[0.16em] font-medium text-[#1F1A17] border-b border-[#1F1A17] pb-1.5 transition-colors hover:text-[#7A5F38] hover:border-[#7A5F38] cursor-pointer"
                        >
                          <span>Discover Gown</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-1"
                            strokeWidth={1.6}
                          />
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={onBookAppointment}
                        className="text-[12px] tracking-[0.14em] text-[#6E635A] transition-colors hover:text-[#1F1A17] cursor-pointer"
                      >
                        Request Private Fitting
                      </button>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
