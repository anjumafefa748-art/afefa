import {MessageCircle} from 'lucide-react';
import {
  CATEGORIES,
  type BridalCategory,
  type BridalProduct,
} from '../data/boutique';
import {buildProductWhatsAppUrl, formatINR} from '../utils/whatsapp';
import {ResilientImage} from './ResilientImage';
import {ScrollReveal} from './ScrollReveal';

interface CollectionSectionProps {
  products: BridalProduct[];
  selectedCategory: BridalCategory;
  onlyNewArrivals: boolean;
  onSelectCategory: (category: BridalCategory) => void;
  onToggleNewArrivals: (value: boolean) => void;
  onViewDetails: (product: BridalProduct) => void;
}

export function CollectionSection({
  products,
  selectedCategory,
  onlyNewArrivals,
  onSelectCategory,
  onToggleNewArrivals,
  onViewDetails,
}: CollectionSectionProps) {
  const filteredProducts = products.filter((product) => {
    if (onlyNewArrivals && !product.isNewArrival) return false;
    if (selectedCategory !== 'All' && product.category !== selectedCategory) {
      return false;
    }
    return true;
  });

  return (
    <section
      id="collection"
      className="relative bg-[#FAF7F2] py-24 md:py-32 scroll-mt-16"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        {/* Section Header */}
        <ScrollReveal className="flex flex-col items-center text-center max-w-2xl mx-auto">
          <p className="text-[12px] tracking-[0.22em] text-[#7A5F38]">
            2026 Bridal Atelier
          </p>
          <h2 className="mt-4 font-serif font-light text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.08] text-[#1F1A17]">
            New Bridal Collection
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-[#4E453E]">
            Silhouettes sculpted from French Chantilly lace, Italian organza,
            and hand-embroidered silk—tailored to your measurements in
            Hyderabad.
          </p>
        </ScrollReveal>

        {/* Clean Interactive Filter Controls */}
        <div className="mt-14 flex flex-col gap-5 border-y border-[#DFD2C0] py-5">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5">
            {CATEGORIES.map((category) => {
              const isActive =
                !onlyNewArrivals && selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    onToggleNewArrivals(false);
                    onSelectCategory(category);
                  }}
                  className={`relative py-1.5 text-[12px] md:text-[13px] tracking-[0.06em] whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#1F1A17] font-medium after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-[#7A5F38]'
                      : 'text-[#6E635A] hover:text-[#1F1A17]'
                  }`}
                >
                  {category}
                </button>
              );
            })}

            <span
              aria-hidden="true"
              className="hidden sm:inline-block h-4 w-[1px] bg-[#DFD2C0]"
            />

            <button
              type="button"
              onClick={() => onToggleNewArrivals(!onlyNewArrivals)}
              className={`relative py-1.5 text-[12px] md:text-[13px] tracking-[0.08em] whitespace-nowrap transition-colors cursor-pointer ${
                onlyNewArrivals
                  ? 'text-[#7A5F38] font-medium after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-[#7A5F38]'
                  : 'text-[#6E635A] hover:text-[#7A5F38]'
              }`}
            >
              New Arrivals Only
            </button>
          </div>
        </div>

        {/* Result Count & Subtle Reset */}
        <div className="mt-6 flex items-center justify-between text-xs text-[#6E635A]">
          <p className="tabular-nums">
            Showing {filteredProducts.length}{' '}
            {filteredProducts.length === 1 ? 'creation' : 'creations'}
            {onlyNewArrivals ? ' · New Arrivals' : ''}
            {!onlyNewArrivals && selectedCategory !== 'All'
              ? ` · ${selectedCategory}`
              : ''}
          </p>
          {(selectedCategory !== 'All' || onlyNewArrivals) && (
            <button
              type="button"
              onClick={() => {
                onSelectCategory('All');
                onToggleNewArrivals(false);
              }}
              className="underline underline-offset-4 hover:text-[#1F1A17] transition-colors cursor-pointer"
            >
              View full collection
            </button>
          )}
        </div>

        {/* Editorial Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-16 py-16 text-center border border-[#DFD2C0] bg-[#F4EFE6]">
            <p className="font-serif text-2xl text-[#1F1A17]">
              No gowns match this selection
            </p>
            <p className="mt-2 text-sm text-[#6E635A]">
              Explore our complete bridal archive or speak directly with our
              stylist for custom designs.
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectCategory('All');
                onToggleNewArrivals(false);
              }}
              className="mt-6 px-6 py-2.5 bg-[#1F1A17] text-[#FAF7F2] text-xs tracking-[0.14em] hover:bg-[#7A5F38] transition-colors cursor-pointer"
            >
              Show All Gowns
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
            {filteredProducts.map((product, index) => (
              <ScrollReveal key={product.id} delayMs={(index % 3) * 70}>
                <article className="group flex h-full flex-col">
                  {/* Uniform Portrait Editorial Frame */}
                  <div
                    onClick={() => onViewDetails(product)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onViewDetails(product);
                      }
                    }}
                    aria-label={`View details for ${product.name}`}
                    className="relative aspect-[3/4] w-full overflow-hidden bg-[#EBE1D2] cursor-pointer"
                  >
                    <ResilientImage
                      src={product.image}
                      alt={product.name}
                      className={`h-full w-full object-cover ${
                        product.imagePosition ?? 'object-center'
                      } transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.045]`}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[#1F1A17]/0 transition-colors duration-300 group-hover:bg-[#1F1A17]/12"
                    />
                  </div>

                  {/* Clean Unboxed Card Metadata */}
                  <div className="mt-5 flex flex-1 flex-col">
                    <div className="flex items-center justify-between gap-2 text-[11px] tracking-[0.14em] text-[#7A5F38]">
                      <span>{product.category}</span>
                      {product.isNewArrival && (
                        <span className="text-[#6E635A]">New Season</span>
                      )}
                    </div>

                    <div className="mt-2 flex items-baseline justify-between gap-4">
                      <h3 className="font-serif text-[25px] leading-tight text-[#1F1A17]">
                        <button
                          type="button"
                          onClick={() => onViewDetails(product)}
                          className="text-left transition-colors hover:text-[#7A5F38] cursor-pointer"
                        >
                          {product.name}
                        </button>
                      </h3>
                      <span className="text-[15px] font-medium tracking-[0.02em] text-[#1F1A17] tabular-nums whitespace-nowrap shrink-0">
                        {formatINR(product.priceINR)}
                      </span>
                    </div>

                    <p className="mt-2.5 text-[14px] leading-relaxed text-[#4E453E] line-clamp-2">
                      {product.shortDescription}
                    </p>

                    {/* Action Row Aligned to Card Baseline */}
                    <div className="mt-auto pt-5 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onViewDetails(product)}
                        className="flex-1 py-2.5 px-4 border border-[#1F1A17] text-[#1F1A17] text-[11px] tracking-[0.14em] font-medium whitespace-nowrap transition-colors duration-200 hover:bg-[#1F1A17] hover:text-[#FAF7F2] cursor-pointer"
                      >
                        View Details
                      </button>

                      <a
                        href={buildProductWhatsAppUrl(
                          product.name,
                          product.priceINR
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-[#F4EFE6] border border-[#DFD2C0] text-[#1F1A17] text-[11px] tracking-[0.12em] font-medium whitespace-nowrap transition-colors duration-200 hover:border-[#7A5F38] hover:text-[#7A5F38]"
                      >
                        <MessageCircle
                          className="h-3.5 w-3.5 shrink-0"
                          strokeWidth={1.6}
                        />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
