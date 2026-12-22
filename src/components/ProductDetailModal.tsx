import {useEffect, useState} from 'react';
import {MessageCircle, X} from 'lucide-react';
import type {BridalProduct} from '../data/boutique';
import {buildProductWhatsAppUrl, formatINR} from '../utils/whatsapp';
import {ResilientImage} from './ResilientImage';

interface ProductDetailModalProps {
  product: BridalProduct | null;
  onClose: () => void;
  onBookFitting: (productName: string) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onBookFitting,
}: ProductDetailModalProps) {
  const [selectedSize, setSelectedSize] = useState<string>('M');

  useEffect(() => {
    if (!product) return;
    setSelectedSize(product.sizes.includes('M') ? 'M' : product.sizes[0]);
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1512]/70 backdrop-blur-xs p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      onClick={onClose}
    >
      <div
        className="relative grid w-full max-w-5xl grid-cols-1 md:grid-cols-12 bg-[#FAF7F2] shadow-2xl overflow-hidden my-auto animate-modal-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close gown details"
          className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center bg-[#FAF7F2]/90 border border-[#DFD2C0] text-[#1F1A17] transition-colors hover:border-[#7A5F38] hover:text-[#7A5F38] cursor-pointer"
        >
          <X className="h-4 w-4" strokeWidth={1.6} />
        </button>

        {/* Left Portrait Image */}
        <div className="md:col-span-6 bg-[#EBE1D2] min-h-[320px] max-h-[85vh]">
          <ResilientImage
            src={product.image}
            alt={product.name}
            className={`h-full w-full object-cover ${
              product.imagePosition ?? 'object-center'
            }`}
          />
        </div>

        {/* Right Contiguous Couture Purchase Module */}
        <div className="md:col-span-6 flex flex-col justify-between p-7 sm:p-9 lg:p-11 overflow-y-auto max-h-[85vh]">
          <div>
            <p className="text-[11px] tracking-[0.2em] text-[#7A5F38]">
              {product.category}
              {product.isNewArrival ? ' · New Season' : ''}
            </p>
            <h2 className="mt-2 font-serif font-light text-3xl lg:text-[38px] leading-tight text-[#1F1A17]">
              {product.name}
            </h2>
            <p className="mt-3 text-xl font-medium text-[#1F1A17] tabular-nums">
              {formatINR(product.priceINR)}
              <span className="ml-2 text-xs font-normal text-[#6E635A]">
                Inclusive of standard fitting
              </span>
            </p>

            <p className="mt-5 text-[14px] leading-[1.75] text-[#4E453E]">
              {product.fullDescription}
            </p>

            {/* Couture Specification List */}
            <dl className="mt-6 space-y-2.5 border-y border-[#DFD2C0] py-5 text-[13px]">
              <div className="flex justify-between gap-4">
                <dt className="text-[#6E635A]">Fabric</dt>
                <dd className="text-right text-[#1F1A17]">{product.fabric}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#6E635A]">Silhouette</dt>
                <dd className="text-right text-[#1F1A17]">
                  {product.silhouette}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#6E635A]">Artisan Detail</dt>
                <dd className="text-right text-[#1F1A17]">
                  {product.embroidery}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#6E635A]">Colour</dt>
                <dd className="text-right text-[#1F1A17]">{product.color}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#6E635A]">Tailoring Time</dt>
                <dd className="text-right text-[#1F1A17]">
                  {product.leadTime}
                </dd>
              </div>
            </dl>

            {/* Size Selection */}
            <div className="mt-6">
              <p className="text-[11px] tracking-[0.16em] text-[#4E453E]">
                Preferred Size
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[48px] px-3 py-2 text-xs tracking-[0.06em] border transition-colors cursor-pointer ${
                      selectedSize === size
                        ? 'border-[#1F1A17] bg-[#1F1A17] text-[#FAF7F2]'
                        : 'border-[#DFD2C0] bg-white text-[#4E453E] hover:border-[#7A5F38]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Primary Actions */}
          <div className="mt-8 flex flex-col gap-3">
            <a
              href={buildProductWhatsAppUrl(
                product.name,
                product.priceINR,
                selectedSize
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 bg-[#1F1A17] px-6 py-3.5 text-[12px] tracking-[0.15em] font-medium text-[#FAF7F2] transition-colors hover:bg-[#7A5F38]"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.6} />
              <span>Enquire on WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => {
                onClose();
                onBookFitting(product.name);
              }}
              className="border border-[#1F1A17] px-6 py-3.5 text-[12px] tracking-[0.15em] font-medium text-[#1F1A17] transition-colors hover:bg-[#EBE1D2] cursor-pointer"
            >
              Book Private Fitting
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
