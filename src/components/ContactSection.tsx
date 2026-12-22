import {useState, type FormEvent} from 'react';
import {
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  ExternalLink,
} from 'lucide-react';
import {BOUTIQUE_INFO} from '../data/boutique';
import {buildTelUrl, buildWhatsAppUrl} from '../utils/whatsapp';
import {ScrollReveal} from './ScrollReveal';

interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  eventDate: string;
  message: string;
}

const INITIAL_FORM: ContactFormData = {
  name: '',
  phone: '',
  email: '',
  eventDate: '',
  message: '',
};

export function ContactSection() {
  const [form, setForm] = useState<ContactFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<ContactFormData>>({});
  const [submittedRecord, setSubmittedRecord] = useState<{
    name: string;
    phone: string;
    message: string;
  } | null>(null);

  const validate = (): boolean => {
    const next: Partial<ContactFormData> = {};
    if (!form.name.trim()) next.name = 'Please enter your full name.';
    if (!/^[+\d\s-]{10,}$/.test(form.phone.trim())) {
      next.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (
      form.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please share a brief note about your enquiry.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const record = {
      ...form,
      submittedAt: new Date().toISOString(),
    };

    try {
      const existing = JSON.parse(
        localStorage.getItem('maison_meher_enquiries') || '[]'
      ) as unknown[];
      localStorage.setItem(
        'maison_meher_enquiries',
        JSON.stringify([record, ...existing].slice(0, 20))
      );
    } catch {
      // Ignore storage errors in private browsing modes
    }

    setSubmittedRecord({
      name: form.name.trim(),
      phone: form.phone.trim(),
      message: form.message.trim(),
    });
    setForm(INITIAL_FORM);
    setErrors({});
  };

  const handleFieldChange = (field: keyof ContactFormData, value: string) => {
    setForm((prev) => ({...prev, [field]: value}));
    if (errors[field]) {
      setErrors((prev) => ({...prev, [field]: undefined}));
    }
  };

  return (
    <section
      id="contact"
      className="bg-[#F4EFE6] py-24 md:py-32 border-t border-[#E6DAC8] scroll-mt-16"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        <ScrollReveal className="max-w-2xl">
          <p className="text-[12px] tracking-[0.22em] text-[#7A5F38]">
            Visit Our Salon
          </p>
          <h2 className="mt-4 font-serif font-light text-[clamp(2.25rem,4.5vw,3.6rem)] leading-[1.08] text-[#1F1A17]">
            Begin Your Bridal Journey
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#4E453E]">
            Connect with our Hyderabad atelier for private styling trials,
            custom sizing, or pricing details in Indian Rupees (₹).
          </p>
        </ScrollReveal>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Contact Information & Actions */}
          <ScrollReveal className="lg:col-span-5 space-y-8">
            <div className="space-y-6 border-t border-[#DFD2C0] pt-7">
              <div className="flex items-start gap-4">
                <MapPin
                  className="mt-1 h-4 w-4 shrink-0 text-[#7A5F38]"
                  strokeWidth={1.6}
                />
                <div>
                  <p className="text-[11px] tracking-[0.16em] text-[#7A5F38]">
                    Boutique Location
                  </p>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-[#1F1A17]">
                    {BOUTIQUE_INFO.address}
                  </p>
                  <a
                    href={BOUTIQUE_INFO.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#6E635A] underline underline-offset-4 hover:text-[#1F1A17]"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="h-3 w-3" strokeWidth={1.6} />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone
                  className="mt-1 h-4 w-4 shrink-0 text-[#7A5F38]"
                  strokeWidth={1.6}
                />
                <div>
                  <p className="text-[11px] tracking-[0.16em] text-[#7A5F38]">
                    Direct Line
                  </p>
                  <a
                    href={buildTelUrl()}
                    className="mt-1.5 inline-block text-[18px] font-serif text-[#1F1A17] tabular-nums transition-colors hover:text-[#7A5F38]"
                  >
                    {BOUTIQUE_INFO.phoneDisplay}
                  </a>
                  <p className="mt-0.5 text-xs text-[#6E635A]">
                    Tap to call our boutique directly
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock
                  className="mt-1 h-4 w-4 shrink-0 text-[#7A5F38]"
                  strokeWidth={1.6}
                />
                <div>
                  <p className="text-[11px] tracking-[0.16em] text-[#7A5F38]">
                    Salon Hours
                  </p>
                  <p className="mt-1.5 text-[14px] text-[#1F1A17]">
                    {BOUTIQUE_INFO.hours}
                  </p>
                  <p className="mt-0.5 text-xs text-[#6E635A]">
                    {BOUTIQUE_INFO.hoursNote}
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2.5 bg-[#1F1A17] px-6 py-3.5 text-[12px] tracking-[0.15em] font-medium text-[#FAF7F2] whitespace-nowrap transition-colors hover:bg-[#7A5F38]"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.6} />
                <span>Chat on WhatsApp</span>
              </a>
              <a
                href={buildTelUrl()}
                className="inline-flex flex-1 items-center justify-center gap-2.5 border border-[#1F1A17] px-6 py-3.5 text-[12px] tracking-[0.15em] font-medium text-[#1F1A17] whitespace-nowrap transition-colors hover:bg-[#1F1A17] hover:text-[#FAF7F2]"
              >
                <Phone className="h-4 w-4" strokeWidth={1.6} />
                <span>Call {BOUTIQUE_INFO.phoneRaw}</span>
              </a>
            </div>
          </ScrollReveal>

          {/* Contact Enquiry Form */}
          <ScrollReveal delayMs={90} className="lg:col-span-7">
            <div className="border border-[#DFD2C0] bg-[#FAF7F2] p-7 md:p-10">
              {submittedRecord ? (
                <div className="py-6 text-center">
                  <CheckCircle2
                    className="mx-auto h-10 w-10 text-[#7A5F38]"
                    strokeWidth={1.35}
                  />
                  <h3 className="mt-4 font-serif text-3xl text-[#1F1A17]">
                    Thank You, {submittedRecord.name}
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#4E453E]">
                    Your bridal enquiry has been saved. Our stylist will reach
                    out shortly on{' '}
                    <span className="tabular-nums font-medium">
                      {submittedRecord.phone}
                    </span>
                    .
                  </p>
                  <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a
                      href={buildWhatsAppUrl(
                        `Hello, my name is ${submittedRecord.name}. ${submittedRecord.message}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#1F1A17] px-7 py-3 text-xs tracking-[0.14em] text-[#FAF7F2] hover:bg-[#7A5F38] transition-colors"
                    >
                      <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.6} />
                      <span>Send via WhatsApp Now</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedRecord(null)}
                      className="w-full sm:w-auto px-7 py-3 border border-[#DFD2C0] text-xs tracking-[0.14em] text-[#4E453E] hover:border-[#1F1A17] hover:text-[#1F1A17] transition-colors cursor-pointer"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <h3 className="font-serif text-[28px] leading-tight text-[#1F1A17]">
                    Send an Enquiry
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[11px] tracking-[0.14em] text-[#4E453E]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) =>
                          handleFieldChange('name', e.target.value)
                        }
                        placeholder="Your name"
                        className="mt-2 w-full border-b border-[#CFC0AC] bg-transparent py-2.5 text-[14px] text-[#1F1A17] placeholder:text-[#9A8E82] focus:border-[#7A5F38] focus:outline-none"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-[#9E3A2B]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-[11px] tracking-[0.14em] text-[#4E453E]"
                      >
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) =>
                          handleFieldChange('phone', e.target.value)
                        }
                        placeholder="+91 99903 46156"
                        className="mt-2 w-full border-b border-[#CFC0AC] bg-transparent py-2.5 text-[14px] text-[#1F1A17] tabular-nums placeholder:text-[#9A8E82] focus:border-[#7A5F38] focus:outline-none"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-[#9E3A2B]">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[11px] tracking-[0.14em] text-[#4E453E]"
                      >
                        Email Address (Optional)
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) =>
                          handleFieldChange('email', e.target.value)
                        }
                        placeholder="you@example.com"
                        className="mt-2 w-full border-b border-[#CFC0AC] bg-transparent py-2.5 text-[14px] text-[#1F1A17] placeholder:text-[#9A8E82] focus:border-[#7A5F38] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-[#9E3A2B]">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-date"
                        className="block text-[11px] tracking-[0.14em] text-[#4E453E]"
                      >
                        Wedding / Event Date
                      </label>
                      <input
                        id="contact-date"
                        type="date"
                        value={form.eventDate}
                        onChange={(e) =>
                          handleFieldChange('eventDate', e.target.value)
                        }
                        className="mt-2 w-full border-b border-[#CFC0AC] bg-transparent py-2.5 text-[14px] text-[#1F1A17] focus:border-[#7A5F38] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[11px] tracking-[0.14em] text-[#4E453E]"
                    >
                      Your Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) =>
                        handleFieldChange('message', e.target.value)
                      }
                      placeholder="Tell us about the gowns you love, your preferred visit date, or custom sizing requests."
                      className="mt-2 w-full resize-none border-b border-[#CFC0AC] bg-transparent py-2.5 text-[14px] text-[#1F1A17] placeholder:text-[#9A8E82] focus:border-[#7A5F38] focus:outline-none"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-[#9E3A2B]">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-10 py-3.5 bg-[#1F1A17] text-[#FAF7F2] text-[12px] tracking-[0.16em] font-medium transition-colors duration-200 hover:bg-[#7A5F38] cursor-pointer"
                  >
                    Submit Enquiry
                  </button>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>

        {/* Store Location Google Maps Embed */}
        <ScrollReveal className="mt-16">
          <div className="overflow-hidden border border-[#DFD2C0] bg-[#EBE1D2]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-6 py-4 bg-[#FAF7F2] border-b border-[#DFD2C0]">
              <p className="text-[12px] tracking-[0.12em] text-[#1F1A17]">
                Store Location · {BOUTIQUE_INFO.address}
              </p>
              <a
                href={BOUTIQUE_INFO.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[#7A5F38] hover:underline whitespace-nowrap"
              >
                Get Directions
              </a>
            </div>
            <iframe
              title="Maison Meher boutique location in Balaguda, Chandrayangutta, Hyderabad"
              src={BOUTIQUE_INFO.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[340px] w-full border-0 grayscale-[20%] contrast-[0.98]"
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
