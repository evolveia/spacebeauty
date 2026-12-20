import { useCallback, useEffect, useState } from 'react';
import { BookingModal } from './components/BookingModal';
import { BookingPanel } from './components/BookingPanel';
import { CartDrawer } from './components/CartDrawer';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroCarousel } from './components/HeroCarousel';
import { LoadingScreen } from './components/LoadingScreen';
import { LoyaltySection } from './components/LoyaltySection';
import { ParallaxBand } from './components/ParallaxBand';
import { ServicesSection } from './components/ServicesSection';
import { ShopSection } from './components/ShopSection';
import { TransformationsSection } from './components/TransformationsSection';
import { VirtualAttendant } from './components/VirtualAttendant';
import { BRAND_ASSETS } from './data/catalog';
import { useScrollReveal } from './hooks/useScrollReveal';
import { TRANSLATIONS } from './i18n/translations';
import type { CartItem, Locale, ServiceId } from './types';
import { calculateCartSummary } from './utils/formatters';
import { PRODUCTS } from './data/catalog';

export default function App() {
  const [locale, setLocale] = useState<Locale>('pt-BR');
  const [isLoading, setIsLoading] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.location.search.includes('autostart=1');
  });
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedServices, setSelectedServices] = useState<ServiceId[]>(['cabelos']);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);

  const t = TRANSLATIONS[locale];
  const { itemCount } = calculateCartSummary(cart, PRODUCTS);
  const bookingSectionReveal = useScrollReveal<HTMLElement>();

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = t.metaTitle;

    const currentOrigin = window.location.origin.replace(/\/+$/, '');
    const canonicalUrl = `${currentOrigin}${window.location.pathname}`;
    const ogImageUrl = `${currentOrigin}${BRAND_ASSETS.ogSalon}`;
    const shareDescription = t.footer.description;

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector<HTMLMetaElement>(selector);
      if (el) el.setAttribute('content', content);
    };

    let canonicalEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.rel = 'canonical';
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', canonicalUrl);

    setMeta('meta[name="description"]', shareDescription);
    setMeta('meta[property="og:url"]', canonicalUrl);
    setMeta('meta[property="og:title"]', t.metaTitle);
    setMeta('meta[property="og:description"]', shareDescription);
    setMeta('meta[property="og:image"]', ogImageUrl);
    setMeta('meta[property="og:image:secure_url"]', ogImageUrl);
    setMeta('meta[name="twitter:url"]', canonicalUrl);
    setMeta('meta[name="twitter:title"]', t.metaTitle);
    setMeta('meta[name="twitter:description"]', shareDescription);
    setMeta('meta[name="twitter:image"]', ogImageUrl);
  }, [locale, t.footer.description, t.metaTitle]);

  const handleLoadingComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  const handleToggleService = (serviceId: ServiceId) => {
    setSelectedServices((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId],
    );
  };

  const handleBookService = (serviceId: ServiceId) => {
    setSelectedServices((prev) =>
      prev.includes(serviceId) ? prev : [...prev, serviceId],
    );
    setBookingModalOpen(true);
  };

  const handleAddToCart = (productId: string) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === productId);
      if (existing) {
        return prev.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prev, { productId, quantity: 1 }];
    });
  };

  const handleUpdateCartQuantity = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.productId !== productId));
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#0B0B0A] text-[#F5F1E8]">
      <LoadingScreen
        visible={isLoading}
        label={t.loadingText}
        onComplete={handleLoadingComplete}
      />

      <Header
        locale={locale}
        onLocaleChange={setLocale}
        t={t}
        cartCount={itemCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenBooking={() => setBookingModalOpen(true)}
      />

      <main>
        <HeroCarousel
          locale={locale}
          t={t}
          onOpenBooking={() => setBookingModalOpen(true)}
        />

        <ServicesSection
          locale={locale}
          t={t}
          onBookService={handleBookService}
        />

        <TransformationsSection
          locale={locale}
          t={t}
          onBookService={handleBookService}
        />

        <ParallaxBand
          image={BRAND_ASSETS.serviceHair}
          objectPosition="52% 38%"
          eyebrow={t.parallaxBandOne.eyebrow}
          title={t.parallaxBandOne.title}
          subtitle={t.parallaxBandOne.subtitle}
          ctaLabel={t.parallaxBandOne.cta}
          onCtaClick={() => scrollToSection('fidelidade')}
        />

        <ShopSection
          locale={locale}
          t={t}
          onAddToCart={handleAddToCart}
          onOpenCart={() => setCartOpen(true)}
          cartCount={itemCount}
        />

        <LoyaltySection locale={locale} t={t} />

        <ParallaxBand
          image={BRAND_ASSETS.heroMens}
          objectPosition="52% 40%"
          eyebrow={t.parallaxBandTwo.eyebrow}
          title={t.parallaxBandTwo.title}
          subtitle={t.parallaxBandTwo.subtitle}
          ctaLabel={t.parallaxBandTwo.cta}
          onCtaClick={() => setBookingModalOpen(true)}
        />

        <section
          id="agendamento"
          ref={bookingSectionReveal.ref}
          className={`reveal-section bg-[#111110] py-20 sm:py-24 lg:py-28 ${
            bookingSectionReveal.isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8">
            <div className="mb-12 max-w-2xl">
              <p className="mb-3 text-xs font-medium tracking-[0.22em] text-[#E5C76B] uppercase">
                {t.booking.eyebrow}
              </p>
              <h2 className="font-serif text-3xl font-medium leading-[1.1] tracking-tight text-[#F5F1E8] sm:text-4xl lg:text-[2.85rem]">
                {t.booking.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#A8A296] sm:text-base">
                {t.booking.subtitle}
              </p>
            </div>

            <BookingPanel
              idPrefix="section-booking"
              locale={locale}
              t={t}
              selectedServices={selectedServices}
              onToggleService={handleToggleService}
            />
          </div>
        </section>

        <ContactSection locale={locale} t={t} />
      </main>

      <Footer locale={locale} t={t} />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        locale={locale}
        t={t}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
      />

      <BookingModal
        open={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        locale={locale}
        t={t}
        selectedServices={selectedServices}
        onToggleService={handleToggleService}
      />

      <VirtualAttendant
        locale={locale}
        t={t}
        onBookService={handleBookService}
      />
    </div>
  );
}
