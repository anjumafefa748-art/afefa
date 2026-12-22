import {Crown, Gem, Scissors, Sparkles} from 'lucide-react';
import {ASSETS, WHY_CHOOSE_US} from '../data/boutique';
import {ResilientImage} from './ResilientImage';
import {ScrollReveal} from './ScrollReveal';

interface AboutSectionProps {
  onBookAppointment: () => void;
}

function FeatureIcon({name}: {name: 'sparkles' | 'gem' | 'scissors' | 'crown'}) {
  const props = {className: 'h-5 w-5 text-[#7A5F38]', strokeWidth: 1.35};
  switch (name) {
    case 'sparkles':
      return <Sparkles {...props} />;
    case 'gem':
      return <Gem {...props} />;
    case 'scissors':
      return <Scissors {...props} />;
    case 'crown':
      return <Crown {...props} />;
  }
}

export function AboutSection({onBookAppointment}: AboutSectionProps) {
  return (
    <section id="about" className="bg-[#FAF7F2] py-24 md:py-32 scroll-mt-16">
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        {/* Split About Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-12 lg:gap-16">
          <ScrollReveal className="lg:col-span-6">
            <div className="relative h-full min-h-[420px] lg:min-h-[580px] overflow-hidden bg-[#EBE1D2]">
              <ResilientImage
                src={ASSETS.atelierDetail}
                alt="Hand-embroidered ivory lace, freshwater pearls, and brass shears inside the Maison Meher atelier"
                className="h-full w-full object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03]"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal
            delayMs={100}
            className="lg:col-span-6 flex flex-col justify-center lg:pl-4"
          >
            <p className="text-[12px] tracking-[0.22em] text-[#7A5F38]">
              About Our Boutique
            </p>
            <h2 className="mt-4 font-serif font-light text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.1] text-[#1F1A17]">
              Made for Your Most Beautiful Moment
            </h2>

            <p className="mt-6 text-[16px] leading-[1.8] text-[#3A322C]">
              We believe every bride deserves a dress as extraordinary as her
              love story. Discover elegance, craftsmanship, and timeless beauty
              with our exclusive bridal collection.
            </p>

            <p className="mt-4 text-[15px] leading-[1.8] text-[#6E635A]">
              From quiet one-on-one consultations at our Hyderabad salon to
              final hand-finished alterations, every seam, pearl, and drape is
              shaped around the way you move and celebrate.
            </p>

            <div className="mt-10 grid grid-cols-3 gap-6 border-y border-[#DFD2C0] py-7">
              <div>
                <p className="font-serif text-3xl md:text-4xl text-[#1F1A17] tabular-nums">
                  180+
                </p>
                <p className="mt-1 text-xs text-[#6E635A]">
                  Hours per heirloom gown
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl md:text-4xl text-[#1F1A17] tabular-nums">
                  1:1
                </p>
                <p className="mt-1 text-xs text-[#6E635A]">
                  Private bridal styling
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl md:text-4xl text-[#1F1A17] tabular-nums">
                  6
                </p>
                <p className="mt-1 text-xs text-[#6E635A]">
                  Curated couture lines
                </p>
              </div>
            </div>

            <div className="mt-9">
              <button
                type="button"
                onClick={onBookAppointment}
                className="px-8 py-3.5 bg-[#1F1A17] text-[#FAF7F2] text-[12px] tracking-[0.16em] font-medium transition-colors duration-200 hover:bg-[#7A5F38] cursor-pointer"
              >
                Schedule a Private Visit
              </button>
            </div>
          </ScrollReveal>
        </div>

        {/* Why Choose Us */}
        <div className="mt-28 md:mt-32">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#DFD2C0]">
            <div>
              <p className="text-[12px] tracking-[0.22em] text-[#7A5F38]">
                The Maison Standard
              </p>
              <h3 className="mt-3 font-serif font-light text-[clamp(1.9rem,3.2vw,2.75rem)] leading-tight text-[#1F1A17]">
                Why Brides Choose Us
              </h3>
            </div>
            <p className="max-w-md text-[14px] leading-relaxed text-[#6E635A]">
              Unrushed fittings, luminous textiles, and thoughtful detailing
              across every silhouette we create.
            </p>
          </ScrollReveal>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {WHY_CHOOSE_US.map((item, idx) => (
              <ScrollReveal key={item.id} delayMs={idx * 70}>
                <div className="flex h-full flex-col border-b border-[#E6DAC8] pb-8 lg:border-b-0 lg:pb-0">
                  <div className="inline-flex h-11 w-11 items-center justify-center border border-[#DFD2C0] bg-[#F4EFE6]">
                    <FeatureIcon name={item.icon} />
                  </div>
                  <h4 className="mt-6 font-serif text-[23px] leading-snug text-[#1F1A17]">
                    {item.title}
                  </h4>
                  <p className="mt-3 text-[14px] leading-relaxed text-[#6E635A]">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
