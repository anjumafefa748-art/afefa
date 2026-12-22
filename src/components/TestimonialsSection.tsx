import {Star} from 'lucide-react';
import {TESTIMONIALS} from '../data/boutique';
import {ScrollReveal} from './ScrollReveal';

export function TestimonialsSection() {
  return (
    <section className="bg-[#FAF7F2] py-24 md:py-32 border-t border-[#E6DAC8]">
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <p className="text-[12px] tracking-[0.22em] text-[#7A5F38]">
            Bride Stories
          </p>
          <h2 className="mt-4 font-serif font-light text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.1] text-[#1F1A17]">
            Words From Our Brides
          </h2>
          <p className="mt-4 text-[14px] text-[#6E635A]">
            Sample bridal reviews—easily customizable with your own client
            stories.
          </p>
        </ScrollReveal>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((item, idx) => (
            <ScrollReveal key={item.id} delayMs={idx * 80}>
              <article className="flex h-full flex-col justify-between border border-[#DFD2C0] bg-[#FFFFFF] p-8 md:p-9">
                <div>
                  <div
                    className="flex items-center gap-1 text-[#9A7B4F]"
                    aria-label={`${item.rating} out of 5 stars`}
                  >
                    {Array.from({length: item.rating}).map((_, i) => (
                      <Star
                        key={i}
                        className="h-3.5 w-3.5 fill-[#9A7B4F]"
                        strokeWidth={1}
                      />
                    ))}
                  </div>

                  <blockquote className="mt-6 font-serif text-[21px] leading-[1.55] text-[#1F1A17] italic">
                    “{item.quote}”
                  </blockquote>
                </div>

                <footer className="mt-8 pt-5 border-t border-[#EBE1D2]">
                  <p className="text-[14px] font-medium tracking-[0.04em] text-[#1F1A17]">
                    {item.brideName}
                  </p>
                  <p className="mt-1 text-[12px] text-[#6E635A]">
                    {item.ceremony}
                  </p>
                  <p className="mt-1 text-[12px] text-[#7A5F38]">
                    {item.gownWorn}
                  </p>
                </footer>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
