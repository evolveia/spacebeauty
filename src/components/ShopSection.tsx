import { useState } from 'react';
import { Check, ShoppingBag } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { useScrollReveal } from '../hooks/useScrollReveal';
import type { TranslationDictionary } from '../i18n/translations';
import type { Locale } from '../types';
import { formatCurrency } from '../utils/formatters';
import { LazyImage } from './LazyImage';

interface ShopSectionProps {
  locale: Locale;
  t: TranslationDictionary;
  onAddToCart: (productId: string) => void;
  onOpenCart: () => void;
  cartCount: number;
}

export function ShopSection({
  locale,
  t,
  onAddToCart,
  onOpenCart,
  cartCount,
}: ShopSectionProps) {
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  const handleBuy = (productId: string) => {
    onAddToCart(productId);
    setJustAddedId(productId);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === productId ? null : curr));
    }, 1200);
  };

  return (
    <section
      id="loja"
      ref={ref}
      className={`reveal-section bg-[#111110] py-20 sm:py-24 lg:py-28 ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 border-b border-[#D4AF37]/18 pb-10 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-medium tracking-[0.22em] text-[#E5C76B] uppercase">
              {t.shop.eyebrow}
            </p>
            <h2 className="font-serif text-3xl font-medium leading-[1.1] tracking-tight text-[#F5F1E8] sm:text-4xl lg:text-[2.85rem]">
              {t.shop.title}
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#A8A296] sm:text-base">
              {t.shop.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex cursor-pointer items-center gap-2.5 self-start border border-[#D4AF37]/35 bg-[#141413] px-5 py-3 text-xs font-semibold tracking-[0.12em] text-[#F5F1E8] uppercase transition-colors hover:border-[#E5C76B] hover:text-[#E5C76B] sm:self-auto whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="h-4 w-4 text-[#E5C76B]" aria-hidden="true" />
            <span>{t.shop.openCart}</span>
            <span className="text-[#E5C76B] tabular-nums">({cartCount})</span>
          </button>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {PRODUCTS.map((product) => {
            const added = justAddedId === product.id;
            return (
              <article
                key={product.id}
                data-testid={`product-card-${product.id}`}
                className="group flex flex-col border border-[#D4AF37]/15 bg-[#141413] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D4AF37]/42"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1B1A18]">
                  <LazyImage
                    src={product.image.src}
                    alt={product.name[locale]}
                    objectPosition={product.image.objectPosition}
                    scale={product.image.scale}
                    containerClassName="h-full w-full"
                    className="group-hover:brightness-105"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 text-xs text-[#A8A296]">
                    <span>{product.category[locale]}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {typeof product.volume === 'string'
                        ? product.volume
                        : product.volume[locale]}
                    </span>
                  </div>

                  <h3 className="mt-2 font-serif text-xl font-medium leading-snug text-[#F5F1E8] sm:text-[1.45rem]">
                    {product.name[locale]}
                  </h3>

                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#A8A296]">
                    {product.description[locale]}
                  </p>

                  <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#D4AF37]/14 pt-4">
                    <span className="text-lg font-medium text-[#E5C76B] tabular-nums">
                      {formatCurrency(product.price, locale)}
                    </span>

                    <button
                      type="button"
                      onClick={() => handleBuy(product.id)}
                      className={`gold-shimmer-btn inline-flex cursor-pointer items-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase whitespace-nowrap shrink-0 ${
                        added
                          ? 'bg-[#E5C76B] text-[#0B0B0A]'
                          : 'bg-[#D4AF37] text-[#0B0B0A] hover:bg-[#E5C76B]'
                      }`}
                    >
                      {added ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t.shop.addedFeedback}</span>
                        </>
                      ) : (
                        <span>{t.shop.buyButton}</span>
                      )}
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
