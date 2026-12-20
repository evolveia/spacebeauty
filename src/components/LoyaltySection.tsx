import { Check, MessageCircle } from 'lucide-react';
import { LOYALTY_PLANS } from '../data/catalog';
import { useScrollReveal } from '../hooks/useScrollReveal';
import type { TranslationDictionary } from '../i18n/translations';
import type { Locale } from '../types';
import {
  buildWhatsAppUrl,
  formatCurrency,
  formatLoyaltyWhatsAppMessage,
} from '../utils/formatters';

interface LoyaltySectionProps {
  locale: Locale;
  t: TranslationDictionary;
}

export function LoyaltySection({ locale, t }: LoyaltySectionProps) {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      id="fidelidade"
      ref={ref}
      className={`reveal-section bg-[#0B0B0A] py-20 sm:py-24 lg:py-28 ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs font-medium tracking-[0.22em] text-[#E5C76B] uppercase">
            {t.loyalty.eyebrow}
          </p>
          <h2 className="font-serif text-3xl font-medium leading-[1.1] tracking-tight text-[#F5F1E8] sm:text-4xl lg:text-[2.85rem]">
            {t.loyalty.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#A8A296] sm:text-base">
            {t.loyalty.subtitle}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch lg:gap-7">
          {LOYALTY_PLANS.map((plan) => {
            const waUrl = buildWhatsAppUrl(
              formatLoyaltyWhatsAppMessage(plan.name[locale], plan.monthlyPrice, locale),
            );
            return (
              <article
                key={plan.id}
                className={`relative flex flex-col border p-7 transition-all duration-300 sm:p-8 ${
                  plan.featured
                    ? 'border-[#D4AF37]/65 bg-gradient-to-b from-[#1B1A18] to-[#141413]'
                    : 'border-[#D4AF37]/16 bg-[#141413] hover:border-[#D4AF37]/38'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-serif text-2xl font-medium text-[#F5F1E8] sm:text-[1.75rem]">
                    {plan.name[locale]}
                  </h3>
                  {plan.badge && (
                    <span className="text-[11px] font-semibold tracking-[0.12em] text-[#E5C76B] uppercase">
                      {plan.badge[locale]}
                    </span>
                  )}
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-[#A8A296]">
                  {plan.tagline[locale]}
                </p>

                <div className="mt-7 flex items-baseline gap-1 border-b border-[#D4AF37]/15 pb-6">
                  <span className="font-serif text-4xl font-semibold text-[#F5F1E8] tabular-nums">
                    {formatCurrency(plan.monthlyPrice, locale)}
                  </span>
                  <span className="text-sm text-[#A8A296]">{t.loyalty.perMonth}</span>
                </div>

                <ul className="mt-6 flex-1 space-y-3.5 text-sm leading-relaxed text-[#E2DDD2]">
                  {plan.benefits[locale].map((benefit) => (
                    <li key={benefit} className="flex items-start gap-3">
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-[#D4AF37]"
                        aria-hidden="true"
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`gold-shimmer-btn mt-8 inline-flex w-full items-center justify-center gap-2 px-5 py-3.5 text-xs font-semibold tracking-[0.12em] uppercase ${
                    plan.featured
                      ? 'bg-[#D4AF37] text-[#0B0B0A] hover:bg-[#E5C76B]'
                      : 'border border-[#D4AF37]/45 text-[#F5F1E8] hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0B0B0A]'
                  }`}
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{t.loyalty.subscribeButton}</span>
                </a>
              </article>
            );
          })}
        </div>

        <p className="mt-8 text-center text-xs text-[#A8A296]">{t.loyalty.disclaimer}</p>
      </div>
    </section>
  );
}
