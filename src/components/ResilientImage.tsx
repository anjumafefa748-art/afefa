import {useState} from 'react';
import {BOUTIQUE_INFO} from '../data/boutique';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  onError?: () => void;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  onError,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F4EFE6] via-[#EBE1D2] to-[#DFD2C0] p-6 text-center ${className}`}
      >
        <span className="font-serif text-3xl tracking-widest text-[#7A5F38]">
          M
        </span>
        <span className="mt-2 font-serif text-sm tracking-[0.18em] text-[#4E453E]">
          {BOUTIQUE_INFO.brandName}
        </span>
        <span className="mt-1 max-w-[180px] text-xs text-[#6E635A] line-clamp-2">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => {
        setFailed(true);
        onError?.();
      }}
      className={className}
    />
  );
}
