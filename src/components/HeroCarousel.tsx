import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES } from '../data/catalog';
import type { TranslationDictionary } from '../i18n/translations';
import type { Locale } from '../types';

interface HeroCarouselProps {
  locale: Locale;
  t: TranslationDictionary;
  onOpenBooking: () => void;
}

export function HeroCarousel({ locale, t, onOpenBooking }: HeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [scrollShift, setScrollShift] = useState(0);
  const pointerStartX = useRef<number | null>(null);

  const goTo = useCallback((index: number) => {
    const total = HERO_SLIDES.length;
    setActiveIndex(((index % total) + total) % total);
  }, []);

  const next = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);
  const prev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const y = Math.min(window.scrollY, 900);
        setScrollShift(y * 0.16);
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    pointerStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLElement>) => {
    if (pointerStartX.current === null) return;
    const delta = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(delta) > 55) {
      if (delta < 0) next();
      else prev();
    }
  };

  const activeSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      id="inicio"
      aria-roledescription="carousel"
      aria-label="Space Beauty Destaques"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      className="relative flex min-h-[90svh] w-full items-end overflow-hidden bg-[#0B0B0A] lg:min-h-[92vh]"
    >
      {HERO_SLIDES.map((slide, index) => {
        const isCurrent = index === activeIndex;
        const slideCrop =
          index === 0
            ? `translate3d(-22%, ${scrollShift * 0.08}px, 0) scale(1.75)`
            : `translate3d(0, ${scrollShift}px, 0) scale(${isCurrent ? 1.03 : 1.08})`;
        return (
          <div
            key={slide.id}
            aria-hidden={!isCurrent}
            className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
              isCurrent ? 'opacity-100' : 'pointer-events-none opacity-0'
            }`}
          >
            <div
              className="absolute inset-0 will-change-transform"
              style={{
                transform: slideCrop,
                transformOrigin: index === 0 ? '82% 45%' : 'center center',
                transition: 'transform 1400ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <img
                src={slide.image}
                alt={slide.title[locale]}
                loading={index === 0 ? 'eager' : 'lazy'}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
                style={{ objectPosition: slide.objectPosition }}
              />
            </div>
          </div>
        );
      })}

      {/* Measured contrast scrims ensuring WCAG AA text contrast over all 3 slides */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0A] via-[#0B0B0A]/50 to-[#0B0B0A]/38"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B0B0A] via-[#0B0B0A]/70 to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 pb-16 pt-32 sm:px-6 sm:pb-20 lg:px-8 lg:pb-24">
        <div className="max-w-2xl">
          <p className="mb-4 text-xs font-medium tracking-[0.22em] text-[#E5C76B] uppercase">
            {activeSlide.eyebrow[locale]}
          </p>
          <h1
            data-testid="hero-title"
            className="font-serif text-[2.45rem] font-medium leading-[1.06] tracking-tight text-[#F5F1E8] sm:text-5xl lg:text-[3.9rem]"
          >
            {activeSlide.title[locale]}
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#E2DDD2] sm:text-base lg:text-[1.05rem]">
            {activeSlide.subtitle[locale]}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onOpenBooking}
              className="gold-shimmer-btn cursor-pointer bg-[#D4AF37] px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#0B0B0A] uppercase hover:bg-[#E5C76B] whitespace-nowrap"
            >
              {t.hero.primaryCta}
            </button>
            <a
              href="#servicos"
              className="inline-flex items-center border border-[#F5F1E8]/35 bg-[#0B0B0A]/40 px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#F5F1E8] uppercase backdrop-blur-xs transition-colors hover:border-[#E5C76B] hover:text-[#E5C76B] whitespace-nowrap"
            >
              {t.hero.secondaryCta}
            </a>
          </div>
        </div>

        <div className="mt-12 flex items-center justify-between gap-6 border-t border-[#D4AF37]/18 pt-6">
          <div className="flex items-center gap-3">
            {HERO_SLIDES.map((slide, index) => {
              const active = index === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => goTo(index)}
                  aria-label={t.hero.goToSlide(index + 1)}
                  aria-current={active ? 'true' : undefined}
                  className="group flex cursor-pointer items-center py-2"
                >
                  <span
                    className={`block h-[2px] transition-all duration-300 ${
                      active
                        ? 'w-11 bg-[#D4AF37]'
                        : 'w-6 bg-[#F5F1E8]/35 group-hover:bg-[#E5C76B]/70'
                    }`}
                  />
                </button>
              );
            })}
            <span className="ml-2 text-xs font-medium tracking-[0.16em] text-[#A8A296] tabular-nums">
              0{activeIndex + 1} / 0{HERO_SLIDES.length}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label={t.hero.prevSlide}
              className="flex h-10 w-10 cursor-pointer items-center justify-center border border-[#D4AF37]/25 bg-[#0B0B0A]/55 text-[#F5F1E8] transition-colors hover:border-[#D4AF37] hover:text-[#E5C76B]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label={t.hero.nextSlide}
              className="flex h-10 w-10 cursor-pointer items-center justify-center border border-[#D4AF37]/25 bg-[#0B0B0A]/55 text-[#F5F1E8] transition-colors hover:border-[#D4AF37] hover:text-[#E5C76B]"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
