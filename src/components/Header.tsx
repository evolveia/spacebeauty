import { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { BRAND_ASSETS } from '../data/catalog';
import { LOCALE_OPTIONS, type TranslationDictionary } from '../i18n/translations';
import type { Locale } from '../types';

interface HeaderProps {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  t: TranslationDictionary;
  cartCount: number;
  onOpenCart: () => void;
  onOpenBooking: () => void;
}

export function Header({
  locale,
  onLocaleChange,
  t,
  cartCount,
  onOpenCart,
  onOpenBooking,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '#servicos', label: t.nav.services },
    { href: '#loja', label: t.nav.shop },
    { href: '#fidelidade', label: t.nav.loyalty },
    { href: '#agendamento', label: t.nav.booking },
    { href: '#contato', label: t.nav.contact },
  ];

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 ${
        scrolled || mobileMenuOpen
          ? 'border-[#D4AF37]/20 bg-[#0B0B0A]/94 backdrop-blur-md'
          : 'border-transparent bg-gradient-to-b from-[#0B0B0A]/85 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-6 px-4 sm:h-[74px] sm:px-6 lg:px-8">
        <a
          href="#inicio"
          className="shrink-0 whitespace-nowrap focus-visible:outline-[#E5C76B]"
          aria-label="Space Beauty"
        >
          <img
            src={BRAND_ASSETS.horizontalLogo}
            alt="Space Beauty — Espaço de Beleza Premium"
            className="h-9 w-auto object-contain sm:h-11"
            referrerPolicy="no-referrer"
          />
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-7 lg:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-[13px] font-medium tracking-[0.06em] text-[#F5F1E8]/85 transition-colors hover:text-[#E5C76B] whitespace-nowrap shrink-0"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-[#D4AF37] transition-transform duration-200 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <div
            role="group"
            aria-label={t.nav.languageLabel}
            className="hidden items-center gap-1 border border-[#D4AF37]/20 bg-[#141413]/75 px-1.5 py-1 sm:flex"
          >
            {LOCALE_OPTIONS.map((opt) => {
              const active = opt.code === locale;
              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => onLocaleChange(opt.code)}
                  title={opt.label}
                  aria-label={opt.label}
                  aria-pressed={active}
                  className={`flex cursor-pointer items-center gap-1 px-1.5 py-1 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#D4AF37]/20 text-[#E5C76B]'
                      : 'text-[#A8A296] hover:text-[#F5F1E8]'
                  }`}
                >
                  <span aria-hidden="true" className="text-sm leading-none">
                    {opt.flag}
                  </span>
                  <span className="hidden xl:inline">{opt.shortLabel}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`${t.nav.cart} (${cartCount})`}
            className="relative flex h-10 w-10 cursor-pointer items-center justify-center border border-[#D4AF37]/25 bg-[#141413]/80 text-[#F5F1E8] transition-colors hover:border-[#D4AF37] hover:text-[#E5C76B] shrink-0"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            {cartCount > 0 && (
              <span
                data-testid="cart-badge"
                className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center bg-[#D4AF37] px-1 text-[10px] font-bold text-[#0B0B0A] tabular-nums"
              >
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenBooking}
            className="gold-shimmer-btn hidden cursor-pointer items-center bg-[#D4AF37] px-4 py-2.5 text-xs font-semibold tracking-[0.12em] text-[#0B0B0A] uppercase hover:bg-[#E5C76B] sm:inline-flex whitespace-nowrap shrink-0"
          >
            {t.nav.bookCta}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={mobileMenuOpen}
            className="flex h-10 w-10 cursor-pointer items-center justify-center border border-[#D4AF37]/25 bg-[#141413]/80 text-[#F5F1E8] transition-colors hover:border-[#D4AF37] lg:hidden shrink-0"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-[#D4AF37]/15 bg-[#0B0B0A] px-5 pb-6 pt-4 lg:hidden">
          <nav className="flex flex-col divide-y divide-[#D4AF37]/10">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="py-3.5 font-serif text-xl text-[#F5F1E8] transition-colors hover:text-[#E5C76B]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#D4AF37]/15 pt-5">
            {LOCALE_OPTIONS.map((opt) => {
              const active = opt.code === locale;
              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => onLocaleChange(opt.code)}
                  aria-label={opt.label}
                  aria-pressed={active}
                  className={`flex cursor-pointer items-center gap-1.5 border px-3 py-2 text-xs font-medium transition-colors ${
                    active
                      ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#E5C76B]'
                      : 'border-[#D4AF37]/20 text-[#A8A296]'
                  }`}
                >
                  <span aria-hidden="true" className="text-base leading-none">
                    {opt.flag}
                  </span>
                  <span>{opt.shortLabel}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenBooking();
            }}
            className="gold-shimmer-btn mt-5 w-full cursor-pointer bg-[#D4AF37] px-5 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#0B0B0A] uppercase"
          >
            {t.hero.primaryCta}
          </button>
        </div>
      )}
    </header>
  );
}
