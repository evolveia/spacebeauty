import { useCallback, useRef, useState } from 'react';
import { ArrowUpRight, ChevronsLeftRight } from 'lucide-react';
import { TRANSFORMATIONS } from '../data/catalog';
import { useScrollReveal } from '../hooks/useScrollReveal';
import type { TranslationDictionary } from '../i18n/translations';
import type { Locale, ServiceId, TransformationItem } from '../types';

interface TransformationsSectionProps {
  locale: Locale;
  t: TranslationDictionary;
  onBookService: (serviceId: ServiceId) => void;
}

interface ComparisonCardProps {
  item: TransformationItem;
  locale: Locale;
  t: TranslationDictionary;
  onBookService: (serviceId: ServiceId) => void;
}

function ComparisonCard({ item, locale, t, onBookService }: ComparisonCardProps) {
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const frameRef = useRef<HTMLDivElement | null>(null);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(4, Math.min(96, Math.round(raw * 10) / 10)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((prev) => Math.max(4, prev - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((prev) => Math.min(96, prev + 5));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setPosition(4);
    } else if (e.key === 'End') {
      e.preventDefault();
      setPosition(96);
    }
  };

  const title = item.title[locale];

  return (
    <article
      data-testid={`transformation-card-${item.id}`}
      className="group flex flex-col border border-[#D4AF37]/16 bg-[#141413] transition-colors duration-300 hover:border-[#D4AF37]/42"
    >
      <div
        ref={frameRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative aspect-[4/3] w-full cursor-ew-resize touch-none select-none overflow-hidden bg-[#0B0B0A]"
      >
        <img
          src={item.afterImage}
          alt={`${title} — ${t.transformations.afterLabel}`}
          draggable={false}
          loading="lazy"
          className="pointer-events-none h-full w-full object-cover object-center"
          referrerPolicy="no-referrer"
        />

        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={item.beforeImage}
            alt={`${title} — ${t.transformations.beforeLabel}`}
            draggable={false}
            loading="lazy"
            className="h-full w-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
        </div>

        <span
          aria-hidden="true"
          className={`pointer-events-none absolute left-3 top-3 border border-[#F5F1E8]/20 bg-[#0B0B0A]/78 px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-[#F5F1E8] uppercase backdrop-blur-sm transition-opacity duration-200 ${
            position < 18 ? 'opacity-0' : 'opacity-100'
          }`}
        >
          {t.transformations.beforeLabel}
        </span>

        <span
          aria-hidden="true"
          className={`pointer-events-none absolute right-3 top-3 border border-[#D4AF37]/45 bg-[#0B0B0A]/78 px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-[#E5C76B] uppercase backdrop-blur-sm transition-opacity duration-200 ${
            position > 82 ? 'opacity-0' : 'opacity-100'
          }`}
        >
          {t.transformations.afterLabel}
        </span>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-px bg-[#E5C76B] shadow-[0_0_12px_rgba(229,199,107,0.65)]"
          style={{ left: `${position}%` }}
        />

        <div
          role="slider"
          tabIndex={0}
          aria-label={t.transformations.sliderAriaLabel(title)}
          aria-valuemin={4}
          aria-valuemax={96}
          aria-valuenow={Math.round(position)}
          onKeyDown={handleKeyDown}
          className="absolute top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#E5C76B] bg-[#0B0B0A]/92 text-[#E5C76B] shadow-[0_4px_20px_rgba(0,0,0,0.65)] backdrop-blur-sm transition-transform duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E5C76B] group-hover:scale-105"
          style={{ left: `${position}%` }}
        >
          <ChevronsLeftRight className="h-4 w-4" aria-hidden="true" />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-2 text-[11px] text-[#A8A296]">
          <span className="tracking-[0.12em] text-[#E5C76B] uppercase">
            {item.category[locale]}
          </span>
          <span className="tabular-nums">
            ~{item.durationMinutes} {t.services.minutesUnit}
          </span>
        </div>

        <h3 className="mt-2 font-serif text-2xl font-medium tracking-tight text-[#F5F1E8]">
          {title}
        </h3>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-[#A8A296]">
          {item.description[locale]}
        </p>

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#D4AF37]/14 pt-4">
          <span className="text-[11px] tracking-[0.08em] text-[#A8A296]">
            {t.transformations.dragHint}
          </span>

          <button
            type="button"
            onClick={() => onBookService(item.serviceId)}
            className="gold-shimmer-btn inline-flex cursor-pointer items-center gap-1.5 border border-[#D4AF37]/45 bg-transparent px-4 py-2 text-[11px] font-semibold tracking-[0.1em] text-[#F5F1E8] uppercase hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0B0B0A] whitespace-nowrap shrink-0"
          >
            <span>{t.transformations.bookButton}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}

export function TransformationsSection({
  locale,
  t,
  onBookService,
}: TransformationsSectionProps) {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      id="transformacoes"
      ref={ref}
      className={`reveal-section scroll-mt-20 border-t border-[#D4AF37]/14 bg-[#0E0E0D] py-20 sm:py-24 lg:py-28 ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="mb-3 text-xs font-medium tracking-[0.22em] text-[#E5C76B] uppercase">
            {t.transformations.eyebrow}
          </p>
          <h2 className="font-serif text-3xl font-medium leading-[1.1] tracking-tight text-[#F5F1E8] sm:text-4xl lg:text-[2.75rem]">
            {t.transformations.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#A8A296] sm:text-base">
            {t.transformations.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {TRANSFORMATIONS.map((item) => (
            <ComparisonCard
              key={item.id}
              item={item}
              locale={locale}
              t={t}
              onBookService={onBookService}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
