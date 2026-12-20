import { useEffect, useState } from 'react';
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { PRODUCTS, SALON_UNITS } from '../data/catalog';
import type { TranslationDictionary } from '../i18n/translations';
import type { CartItem, Locale, UnitId } from '../types';
import {
  buildWhatsAppUrl,
  calculateCartSummary,
  formatCheckoutWhatsAppMessage,
  formatCurrency,
  formatPhoneMask,
  isValidWhatsApp,
} from '../utils/formatters';
import { LazyImage } from './LazyImage';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  cart: CartItem[];
  locale: Locale;
  t: TranslationDictionary;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
}

export function CartDrawer({
  open,
  onClose,
  cart,
  locale,
  t,
  onUpdateQuantity,
  onRemoveItem,
}: CartDrawerProps) {
  const [name, setName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [unitId, setUnitId] = useState<UnitId>('boulevard');
  const [fulfillment, setFulfillment] = useState<'pickup' | 'delivery'>('pickup');
  const [showError, setShowError] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const { items, subtotal } = calculateCartSummary(cart, PRODUCTS);
  const selectedUnit = SALON_UNITS.find((u) => u.id === unitId) ?? SALON_UNITS[0];
  const isFormValid = name.trim().length >= 2 && isValidWhatsApp(whatsapp);

  const waUrl = isFormValid
    ? buildWhatsAppUrl(
        formatCheckoutWhatsAppMessage(
          cart,
          PRODUCTS,
          {
            name,
            whatsapp,
            unitName: selectedUnit.name,
            fulfillment,
          },
          locale,
        ),
      )
    : undefined;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0B0B0A]/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={t.shop.cartTitle}
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-l border-[#D4AF37]/25 bg-[#141413] text-[#F5F1E8]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#D4AF37]/18 px-6 py-5">
          <div className="flex items-center gap-3">
            <ShoppingBag className="h-4 w-4 text-[#E5C76B]" aria-hidden="true" />
            <h2 className="font-serif text-2xl font-medium">{t.shop.cartTitle}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.booking.closeModal}
            className="flex h-9 w-9 cursor-pointer items-center justify-center border border-[#D4AF37]/20 text-[#A8A296] transition-colors hover:border-[#D4AF37] hover:text-[#F5F1E8]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="sb-scrollbar flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <ShoppingBag className="h-10 w-10 text-[#9C7C38]/60" aria-hidden="true" />
              <p className="mt-4 text-sm text-[#A8A296]">{t.shop.emptyCart}</p>
              <a
                href="#loja"
                onClick={onClose}
                className="mt-6 border border-[#D4AF37]/40 px-5 py-2.5 text-xs font-semibold tracking-[0.12em] text-[#E5C76B] uppercase transition-colors hover:bg-[#D4AF37] hover:text-[#0B0B0A]"
              >
                {t.shop.continueShopping}
              </a>
            </div>
          ) : (
            <div className="space-y-6">
              <ul className="divide-y divide-[#D4AF37]/14">
                {items.map(({ product, quantity, lineTotal }) => (
                  <li key={product.id} className="flex gap-4 py-4 first:pt-0">
                    <div className="h-20 w-20 shrink-0 overflow-hidden border border-[#D4AF37]/15 bg-[#1B1A18]">
                      <LazyImage
                        src={product.image.src}
                        alt={product.name[locale]}
                        objectPosition={product.image.objectPosition}
                        scale={product.image.scale}
                        containerClassName="h-full w-full"
                      />
                    </div>
                    <div className="flex flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-serif text-lg leading-snug text-[#F5F1E8]">
                          {product.name[locale]}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(product.id)}
                          aria-label={t.shop.removeItem(product.name[locale])}
                          className="cursor-pointer p-1 text-[#A8A296] transition-colors hover:text-[#E5C76B]"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                      <p className="text-xs text-[#A8A296]">
                        {typeof product.volume === 'string'
                          ? product.volume
                          : product.volume[locale]}
                      </p>
                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#D4AF37]/25 bg-[#0B0B0A]">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(product.id, -1)}
                            aria-label={t.shop.decreaseQty(product.name[locale])}
                            className="flex h-7 w-7 cursor-pointer items-center justify-center text-[#F5F1E8] hover:text-[#E5C76B]"
                          >
                            <Minus className="h-3 w-3" aria-hidden="true" />
                          </button>
                          <span className="min-w-7 text-center text-xs font-medium tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(product.id, 1)}
                            aria-label={t.shop.increaseQty(product.name[locale])}
                            className="flex h-7 w-7 cursor-pointer items-center justify-center text-[#F5F1E8] hover:text-[#E5C76B]"
                          >
                            <Plus className="h-3 w-3" aria-hidden="true" />
                          </button>
                        </div>
                        <span className="text-sm font-medium text-[#E5C76B] tabular-nums">
                          {formatCurrency(lineTotal, locale)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="space-y-4 border-t border-[#D4AF37]/18 pt-5">
                <div>
                  <label className="mb-1.5 block text-xs font-medium tracking-[0.08em] text-[#A8A296] uppercase">
                    {t.shop.fulfillmentLabel}
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setFulfillment('pickup')}
                      className={`cursor-pointer border px-3 py-2 text-xs font-medium transition-colors ${
                        fulfillment === 'pickup'
                          ? 'border-[#D4AF37] bg-[#D4AF37]/14 text-[#E5C76B]'
                          : 'border-[#D4AF37]/20 text-[#A8A296] hover:text-[#F5F1E8]'
                      }`}
                    >
                      {t.shop.pickup}
                    </button>
                    <button
                      type="button"
                      onClick={() => setFulfillment('delivery')}
                      className={`cursor-pointer border px-3 py-2 text-xs font-medium transition-colors ${
                        fulfillment === 'delivery'
                          ? 'border-[#D4AF37] bg-[#D4AF37]/14 text-[#E5C76B]'
                          : 'border-[#D4AF37]/20 text-[#A8A296] hover:text-[#F5F1E8]'
                      }`}
                    >
                      {t.shop.delivery}
                    </button>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="cart-unit"
                    className="mb-1.5 block text-xs font-medium tracking-[0.08em] text-[#A8A296] uppercase"
                  >
                    {t.shop.unitLabel}
                  </label>
                  <select
                    id="cart-unit"
                    value={unitId}
                    onChange={(e) => setUnitId(e.target.value as UnitId)}
                    className="w-full border border-[#D4AF37]/25 bg-[#0B0B0A] px-3.5 py-2.5 text-sm text-[#F5F1E8]"
                  >
                    {SALON_UNITS.map((unit) => (
                      <option key={unit.id} value={unit.id}>
                        {unit.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="cart-name"
                    className="mb-1.5 block text-xs font-medium tracking-[0.08em] text-[#A8A296] uppercase"
                  >
                    {t.shop.nameLabel}
                  </label>
                  <input
                    id="cart-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (showError) setShowError(false);
                    }}
                    placeholder={t.shop.namePlaceholder}
                    className="w-full border border-[#D4AF37]/25 bg-[#0B0B0A] px-3.5 py-2.5 text-sm text-[#F5F1E8] placeholder:text-[#A8A296]/55"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cart-whatsapp"
                    className="mb-1.5 block text-xs font-medium tracking-[0.08em] text-[#A8A296] uppercase"
                  >
                    {t.shop.whatsappLabel}
                  </label>
                  <input
                    id="cart-whatsapp"
                    type="tel"
                    inputMode="tel"
                    value={whatsapp}
                    onChange={(e) => {
                      setWhatsapp(formatPhoneMask(e.target.value));
                      if (showError) setShowError(false);
                    }}
                    placeholder={t.shop.whatsappPlaceholder}
                    className="w-full border border-[#D4AF37]/25 bg-[#0B0B0A] px-3.5 py-2.5 text-sm text-[#F5F1E8] placeholder:text-[#A8A296]/55 tabular-nums"
                  />
                </div>

                {showError && !isFormValid && (
                  <p role="alert" className="text-xs text-[#E5C76B]">
                    {t.shop.validationError}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-[#D4AF37]/20 bg-[#0B0B0A] px-6 py-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-xs tracking-[0.12em] text-[#A8A296] uppercase">
                {t.shop.subtotal}
              </span>
              <span
                data-testid="cart-subtotal"
                className="font-serif text-2xl font-semibold text-[#E5C76B] tabular-nums"
              >
                {formatCurrency(subtotal, locale)}
              </span>
            </div>

            {isFormValid && waUrl ? (
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="gold-shimmer-btn flex w-full items-center justify-center gap-2 bg-[#D4AF37] px-5 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#0B0B0A] uppercase hover:bg-[#E5C76B]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{t.shop.checkoutButton}</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() => setShowError(true)}
                className="gold-shimmer-btn flex w-full cursor-pointer items-center justify-center gap-2 bg-[#D4AF37] px-5 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#0B0B0A] uppercase hover:bg-[#E5C76B]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{t.shop.checkoutButton}</span>
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
