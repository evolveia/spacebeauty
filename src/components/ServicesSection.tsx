import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/catalog';
import { useScrollReveal } from '../hooks/useScrollReveal';
import type { TranslationDictionary } from '../i18n/translations';
import type { Locale, ServiceCategory, ServiceId } from '../types';
import { formatCurrency } from '../utils/formatters';
import { LazyImage } from './LazyImage';

interface ServicesSectionProps {
  locale: Locale;
  t: TranslationDictionary;
  onBookService: (serviceId: ServiceId) => void;
}

const FILTER_ORDER: ServiceCategory[] = [
  'all',
  'hair_makeup',
  'nails_spa',
  'aesthetics',
  'signature',
];

export function ServicesSection({ locale, t, onBookService }: ServicesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ServiceCategory>('all');
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  const filteredServices =
    activeFilter === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeFilter);

  return (
    <section
      id="servicos"
      ref={ref}
      className={`reveal-section bg-[#0B0B0A] py-20 sm:py-24 lg:py-28 ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-7 border-b border-[#D4AF37]/18 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="mb-3 text-xs font-medium tracking-[0.22em] text-[#E5C76B] uppercase">
              {t.services.eyebrow}
            </p>
            <h2 className="font-serif text-3xl font-medium leading-[1.1] tracking-tight text-[#F5F1E8] sm:text-4xl lg:text-[2.75rem]">
              {t.services.title}
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#A8A296] sm:text-base">
              {t.services.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={t.services.title}
            className="flex flex-wrap items-center gap-1.5 lg:flex-nowrap"
          >
            {FILTER_ORDER.map((category) => {
              const active = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(category)}
                  className={`cursor-pointer border px-3 py-2 text-[11px] font-medium tracking-[0.04em] transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'border-[#D4AF37] bg-[#D4AF37]/14 text-[#E5C76B]'
                      : 'border-[#D4AF37]/18 text-[#A8A296] hover:border-[#D4AF37]/45 hover:text-[#F5F1E8]'
                  }`}
                >
                  {t.services.filters[category]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {filteredServices.map((service, idx) => {
            const globalIndex = SERVICES.findIndex((s) => s.id === service.id) + 1;
            return (
              <article
                key={service.id}
                data-testid={`service-card-${service.id}`}
                className="group flex flex-col border border-[#D4AF37]/15 bg-[#141413] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D4AF37]/45"
                style={{ transitionDelay: `${Math.min(idx * 25, 160)}ms` }}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <LazyImage
                    src={service.image.src}
                    alt={service.name[locale]}
                    objectPosition={service.image.objectPosition}
                    scale={service.image.scale}
                    containerClassName="h-full w-full"
                    className="group-hover:brightness-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#141413] to-transparent"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 text-xs text-[#A8A296] tabular-nums">
                    <span className="text-[#E5C76B]">
                      {String(globalIndex).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      ~{service.durationMinutes} {t.services.minutesUnit}
                    </span>
                  </div>

                  <h3 className="mt-2 font-serif text-2xl font-medium tracking-tight text-[#F5F1E8]">
                    {service.name[locale]}
                  </h3>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#A8A296]">
                    {service.description[locale]}
                  </p>

                  <div className="mt-6 flex items-end justify-between gap-4 border-t border-[#D4AF37]/14 pt-4">
                    <div>
                      <p className="text-[11px] tracking-[0.08em] text-[#A8A296] uppercase">
                        {t.services.startingFrom}
                      </p>
                      <p className="mt-0.5 text-lg font-medium text-[#E5C76B] tabular-nums">
                        {formatCurrency(service.startingPrice, locale)}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onBookService(service.id)}
                      className="gold-shimmer-btn inline-flex cursor-pointer items-center gap-1.5 border border-[#D4AF37]/45 bg-transparent px-4 py-2.5 text-xs font-semibold tracking-[0.1em] text-[#F5F1E8] uppercase hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0B0B0A] whitespace-nowrap shrink-0"
                    >
                      <span>{t.services.bookButton}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
