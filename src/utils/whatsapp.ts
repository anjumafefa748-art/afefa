export const BOUTIQUE_PHONE_RAW = '9990346156';
export const BOUTIQUE_WHATSAPP_NUMBER = '919990346156';
export const DEFAULT_WHATSAPP_MESSAGE =
  'Hello, I am interested in your wedding dress collection. Please share more details.';

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = customMessage ?? DEFAULT_WHATSAPP_MESSAGE;
  return `https://wa.me/${BOUTIQUE_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildProductWhatsAppUrl(
  productName: string,
  priceINR: number,
  selectedSize?: string
): string {
  const sizePart = selectedSize ? ` (Size: ${selectedSize})` : '';
  const message = `Hello, I am interested in "${productName}"${sizePart} priced at ${formatINR(priceINR)} from your wedding dress collection. Please share more details and appointment availability.`;
  return buildWhatsAppUrl(message);
}

export function buildTelUrl(): string {
  return `tel:+91${BOUTIQUE_PHONE_RAW}`;
}
