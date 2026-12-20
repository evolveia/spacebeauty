import { ArrowRight } from 'lucide-react';
import { useParallax } from '../hooks/useParallax';

interface ParallaxBandProps {
  image: string;
  objectPosition?: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  onCtaClick: () => void;
}

export function ParallaxBand({
  image,
  objectPosition = '50% 40%',
  eyebrow,
  title,
  subtitle,
  ctaLabel,
  onCtaClick,
}: ParallaxBandProps) {
  const { containerRef, offsetY } = useParallax(0.14);

  return (
    <section
      ref={containerRef}
      className="relative isolate flex min-h-[380px] items-center overflow-hidden border-y gold-hairline bg-[#0B0B0A] py-20 sm:min-h-[430px] lg:min-h-[460px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-y-24 inset-x-0 -z-10 will-change-transform"
        style={{ transform: `translate3d(0, ${offsetY}px, 0)` }}
      >
        <img
          src={image}
          alt=""
          loading="lazy"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover opacity-50"
          style={{ objectPosition }}
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#0B0B0A]/92 via-[#0B0B0A]/72 to-[#0B0B0A]/45"
      />

      <div className="mx-auto w-full max-w-[1200px] px-6 lg:px-8">
        <div className="max-w-xl">
          <p className="mb-3 text-xs font-medium tracking-[0.22em] text-[#E5C76B] uppercase">
            {eyebrow}
          </p>
          <h2 className="font-serif text-3xl font-medium leading-[1.12] tracking-tight text-[#F5F1E8] sm:text-4xl lg:text-[2.75rem]">
            {title}
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#D7D1C6] sm:text-base">
            {subtitle}
          </p>
          <button
            type="button"
            onClick={onCtaClick}
            className="gold-shimmer-btn mt-8 inline-flex cursor-pointer items-center gap-2.5 border border-[#D4AF37]/60 bg-[#D4AF37]/10 px-6 py-3 text-xs font-semibold tracking-[0.14em] text-[#F5F1E8] uppercase hover:border-[#E5C76B] hover:bg-[#D4AF37] hover:text-[#0B0B0A] whitespace-nowrap"
          >
            <span>{ctaLabel}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
