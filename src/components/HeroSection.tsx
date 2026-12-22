import {useRef, useState} from 'react';
import {Pause, Play} from 'lucide-react';
import {HERO_POSTER_URL, HERO_VIDEO_URL} from '../data/boutique';

interface HeroSectionProps {
  onExploreCollection: () => void;
  onBookAppointment: () => void;
}

export function HeroSection({
  onExploreCollection,
  onBookAppointment,
}: HeroSectionProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setIsPaused(false);
    } else {
      video.pause();
      setIsPaused(true);
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#1A1512]"
    >
      {/* Full-screen Cinematic Background Video */}
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover object-center"
        src={HERO_VIDEO_URL}
        poster={HERO_POSTER_URL}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      />

      {/* Refined Dark Contrast Scrim for Effortless Editorial Legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#17120F]/55 via-[#17120F]/38 to-[#17120F]/72"
      />

      {/* Subtle Warm Vignette */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_25%,rgba(20,15,12,0.45)_100%)]"
      />

      {/* Hero Editorial Content */}
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 pt-20 pb-24 text-center text-[#FAF7F2]">
        <p className="animate-hero-fade-1 text-[12px] md:text-[13px] tracking-[0.26em] text-[#E6D3B3]">
          Haute Couture Bridal Atelier · Hyderabad
        </p>

        <h1 className="animate-hero-fade-1 mt-6 font-serif font-light text-[clamp(2.5rem,6vw,5.25rem)] leading-[1.06] tracking-[0.04em] text-white">
          Where Every Love Story Begins
        </h1>

        <p className="animate-hero-fade-2 mt-6 max-w-xl text-[15px] md:text-[17px] font-light leading-relaxed tracking-[0.02em] text-[#F4EFE6]/90">
          Discover timeless elegance. Find the wedding dress of your dreams.
        </p>

        <div className="animate-hero-fade-3 mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <button
            type="button"
            onClick={onExploreCollection}
            className="w-full sm:w-auto px-8 py-3.5 bg-[#FAF7F2] text-[#1F1A17] text-[12px] tracking-[0.18em] font-medium whitespace-nowrap transition-all duration-200 hover:bg-[#CBB082] hover:text-[#1F1A17] cursor-pointer"
          >
            Explore Collection
          </button>

          <button
            type="button"
            onClick={onBookAppointment}
            className="w-full sm:w-auto px-8 py-3.5 border border-[#FAF7F2]/75 bg-[#1F1A17]/20 backdrop-blur-xs text-[#FAF7F2] text-[12px] tracking-[0.18em] font-medium whitespace-nowrap transition-all duration-200 hover:bg-[#FAF7F2]/15 hover:border-[#CBB082] cursor-pointer"
          >
            Book an Appointment
          </button>
        </div>
      </div>

      {/* Subtle Scroll Indicator */}
      <a
        href="#collection"
        onClick={(e) => {
          e.preventDefault();
          onExploreCollection();
        }}
        aria-label="Scroll to bridal collection"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center gap-3 text-[#FAF7F2]/80 transition-colors hover:text-[#CBB082]"
      >
        <span className="text-[11px] tracking-[0.22em]">Scroll</span>
        <span className="relative h-10 w-[1px] bg-[#FAF7F2]/25 overflow-hidden">
          <span className="absolute inset-x-0 top-0 h-full bg-[#CBB082] animate-scroll-line" />
        </span>
      </a>

      {/* Accessible Video Pause/Play Toggle */}
      <button
        type="button"
        onClick={togglePlayback}
        aria-label={
          isPaused ? 'Play background fashion film' : 'Pause background fashion film'
        }
        title={isPaused ? 'Play film' : 'Pause film'}
        className="absolute bottom-8 right-6 md:right-10 z-10 inline-flex h-10 w-10 items-center justify-center border border-[#FAF7F2]/35 bg-[#1A1512]/35 backdrop-blur-xs text-[#FAF7F2]/85 transition-colors hover:border-[#CBB082] hover:text-[#CBB082] cursor-pointer"
      >
        {isPaused ? (
          <Play className="h-3.5 w-3.5 ml-0.5" strokeWidth={1.75} />
        ) : (
          <Pause className="h-3.5 w-3.5" strokeWidth={1.75} />
        )}
      </button>
    </section>
  );
}
