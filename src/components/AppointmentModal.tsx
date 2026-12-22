import {useEffect, useState, type FormEvent} from 'react';
import {CheckCircle2, MessageCircle, X} from 'lucide-react';
import {BOUTIQUE_INFO} from '../data/boutique';
import {buildWhatsAppUrl} from '../utils/whatsapp';

interface AppointmentModalProps {
  open: boolean;
  initialGown?: string;
  onClose: () => void;
}

export function AppointmentModal({
  open,
  initialGown = '',
  onClose,
}: AppointmentModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredSlot, setPreferredSlot] = useState('Afternoon (2:00 – 5:00 PM)');
  const [gownInterest, setGownInterest] = useState(initialGown);
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    setGownInterest(initialGown);
  }, [initialGown]);

  useEffect(() => {
    if (!open) return;
    setConfirmed(false);
    setError('');
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[+\d\s-]{10,}$/.test(phone.trim())) {
      setError('Please enter your name and a valid 10-digit contact number.');
      return;
    }

    const booking = {
      name: name.trim(),
      phone: phone.trim(),
      preferredDate,
      preferredSlot,
      gownInterest: gownInterest.trim(),
      createdAt: new Date().toISOString(),
    };

    try {
      const existing = JSON.parse(
        localStorage.getItem('maison_meher_appointments') || '[]'
      ) as unknown[];
      localStorage.setItem(
        'maison_meher_appointments',
        JSON.stringify([booking, ...existing].slice(0, 20))
      );
    } catch {
      // Ignore storage errors
    }

    setError('');
    setConfirmed(true);
  };

  const whatsappSummary = `Hello, I would like to book a private bridal appointment at ${BOUTIQUE_INFO.brandName}.\nName: ${name}\nPhone: ${phone}${
    preferredDate ? `\nPreferred Date: ${preferredDate}` : ''
  }\nTime Slot: ${preferredSlot}${
    gownInterest ? `\nGown of Interest: ${gownInterest}` : ''
  }`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1512]/72 backdrop-blur-xs p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Book a Private Bridal Appointment"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-[#FAF7F2] p-7 sm:p-10 shadow-2xl my-auto animate-modal-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close appointment booking"
          className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center text-[#6E635A] hover:text-[#1F1A17] cursor-pointer"
        >
          <X className="h-5 w-5" strokeWidth={1.5} />
        </button>

        {confirmed ? (
          <div className="py-4 text-center">
            <CheckCircle2
              className="mx-auto h-10 w-10 text-[#7A5F38]"
              strokeWidth={1.35}
            />
            <h3 className="mt-4 font-serif text-3xl text-[#1F1A17]">
              Appointment Requested
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#4E453E]">
              Thank you, {name}. We have noted your request for a private
              consultation at our Chandrayangutta salon.
            </p>
            <div className="mt-7 flex flex-col gap-3">
              <a
                href={buildWhatsAppUrl(whatsappSummary)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#1F1A17] px-6 py-3.5 text-xs tracking-[0.15em] text-[#FAF7F2] hover:bg-[#7A5F38] transition-colors"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.6} />
                <span>Confirm Faster on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="border border-[#DFD2C0] px-6 py-3 text-xs tracking-[0.15em] text-[#4E453E] hover:border-[#1F1A17] cursor-pointer"
              >
                Return to Boutique
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div>
              <p className="text-[11px] tracking-[0.2em] text-[#7A5F38]">
                Private Consultation
              </p>
              <h3 className="mt-2 font-serif text-3xl text-[#1F1A17]">
                Book an Appointment
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#6E635A]">
                {BOUTIQUE_INFO.address} · {BOUTIQUE_INFO.hours}
              </p>
            </div>

            <div>
              <label
                htmlFor="appt-name"
                className="block text-[11px] tracking-[0.14em] text-[#4E453E]"
              >
                Bride’s Name *
              </label>
              <input
                id="appt-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="mt-1.5 w-full border-b border-[#CFC0AC] bg-transparent py-2.5 text-sm text-[#1F1A17] focus:border-[#7A5F38] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="appt-phone"
                className="block text-[11px] tracking-[0.14em] text-[#4E453E]"
              >
                Phone / WhatsApp Number *
              </label>
              <input
                id="appt-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="9990346156"
                className="mt-1.5 w-full border-b border-[#CFC0AC] bg-transparent py-2.5 text-sm text-[#1F1A17] tabular-nums focus:border-[#7A5F38] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="appt-date"
                  className="block text-[11px] tracking-[0.14em] text-[#4E453E]"
                >
                  Preferred Date
                </label>
                <input
                  id="appt-date"
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="mt-1.5 w-full border-b border-[#CFC0AC] bg-transparent py-2.5 text-sm text-[#1F1A17] focus:border-[#7A5F38] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="appt-slot"
                  className="block text-[11px] tracking-[0.14em] text-[#4E453E]"
                >
                  Preferred Time
                </label>
                <select
                  id="appt-slot"
                  value={preferredSlot}
                  onChange={(e) => setPreferredSlot(e.target.value)}
                  className="mt-1.5 w-full border-b border-[#CFC0AC] bg-transparent py-2.5 text-sm text-[#1F1A17] focus:border-[#7A5F38] focus:outline-none"
                >
                  <option value="Morning (11:00 AM – 2:00 PM)">
                    Morning (11:00 AM – 2:00 PM)
                  </option>
                  <option value="Afternoon (2:00 – 5:00 PM)">
                    Afternoon (2:00 – 5:00 PM)
                  </option>
                  <option value="Evening (5:00 – 8:30 PM)">
                    Evening (5:00 – 8:30 PM)
                  </option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="appt-gown"
                className="block text-[11px] tracking-[0.14em] text-[#4E453E]"
              >
                Gown or Style of Interest (Optional)
              </label>
              <input
                id="appt-gown"
                type="text"
                value={gownInterest}
                onChange={(e) => setGownInterest(e.target.value)}
                placeholder="e.g., Celeste Chantilly Ballgown"
                className="mt-1.5 w-full border-b border-[#CFC0AC] bg-transparent py-2.5 text-sm text-[#1F1A17] focus:border-[#7A5F38] focus:outline-none"
              />
            </div>

            {error && <p className="text-xs text-[#9E3A2B]">{error}</p>}

            <button
              type="submit"
              className="w-full bg-[#1F1A17] py-3.5 text-[12px] tracking-[0.16em] font-medium text-[#FAF7F2] transition-colors hover:bg-[#7A5F38] cursor-pointer"
            >
              Request Private Appointment
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
