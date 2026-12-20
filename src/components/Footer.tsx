import { BRAND_ASSETS, SALON_UNITS } from '../data/catalog';
import type { TranslationDictionary } from '../i18n/translations';
import type { Locale } from '../types';

interface FooterProps {
  locale: Locale;
  t: TranslationDictionary;
}

const SOCIAL_LINKS = [
  {
    name: 'X',
    href: 'https://x.com',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: 'Facebook',
    href: 'https://facebook.com',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M13.5 21v-8.2h2.76l.41-3.2H13.5V7.55c0-.93.26-1.56 1.59-1.56h1.7V3.12C16.5 3.08 15.49 3 14.32 3c-2.45 0-4.12 1.5-4.12 4.24V9.6H7.44v3.2h2.76V21z" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    href: 'https://instagram.com',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="1.8" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
      </svg>
    ),
  },
  {
    name: 'YouTube',
    href: 'https://youtube.com',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M21.58 7.19a2.51 2.51 0 0 0-1.77-1.77C18.25 5 12 5 12 5s-6.25 0-7.81.42A2.51 2.51 0 0 0 2.42 7.19 26.2 26.2 0 0 0 2 12a26.2 26.2 0 0 0 .42 4.81 2.51 2.51 0 0 0 1.77 1.77C5.75 19 12 19 12 19s6.25 0 7.81-.42a2.51 2.51 0 0 0 1.77-1.77A26.2 26.2 0 0 0 22 12a26.2 26.2 0 0 0-.42-4.81zM10 15V9l5.2 3z" />
      </svg>
    ),
  },
  {
    name: 'TikTok',
    href: 'https://tiktok.com',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 1 1-2-2.75V9.4a6.34 6.34 0 1 0 5.45 6.27V9.13a8.26 8.26 0 0 0 4.77 1.52V7.2a4.8 4.8 0 0 1-1-.51z" />
      </svg>
    ),
  },
];

export function Footer({ locale, t }: FooterProps) {
  const navLinks = [
    { href: '#servicos', label: t.nav.services },
    { href: '#loja', label: t.nav.shop },
    { href: '#fidelidade', label: t.nav.loyalty },
    { href: '#agendamento', label: t.nav.booking },
    { href: '#contato', label: t.nav.contact },
  ];

  return (
    <footer className="border-t border-[#D4AF37]/20 bg-[#0B0B0A] text-[#F5F1E8]">
      <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <img
              src={BRAND_ASSETS.monogram}
              alt="Space Beauty"
              className="h-14 w-14 object-contain"
              referrerPolicy="no-referrer"
            />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#A8A296]">
              {t.footer.description}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 sm:gap-8 lg:col-span-6">
            <div>
              <h3 className="text-xs font-semibold tracking-[0.18em] text-[#E5C76B] uppercase">
                {t.footer.navigationTitle}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#A8A296]">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="transition-colors hover:text-[#F5F1E8]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-[0.18em] text-[#E5C76B] uppercase">
                {t.footer.unitsTitle}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#A8A296]">
                {SALON_UNITS.map((unit) => (
                  <li key={unit.id}>
                    <span className="text-[#F5F1E8]">{unit.name}</span>
                    <span className="block text-xs text-[#A8A296]">{unit.hours[locale]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.18em] text-[#E5C76B] uppercase">
              {t.footer.socialTitle}
            </h3>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="flex h-10 w-10 items-center justify-center border border-[#D4AF37]/25 bg-[#141413] text-[#F5F1E8] transition-colors hover:border-[#D4AF37] hover:text-[#E5C76B]"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-[#D4AF37]/14 pt-6 text-center text-xs text-[#A8A296]">
          <p>{t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
