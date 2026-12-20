import { useState } from 'react';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SALON_UNITS, SERVICES } from '../data/catalog';
import { useScrollReveal } from '../hooks/useScrollReveal';
import type { TranslationDictionary } from '../i18n/translations';
import type { ContactFormValues, Locale } from '../types';
import {
  buildWhatsAppUrl,
  formatContactWhatsAppMessage,
  formatPhoneMask,
  SPACE_BEAUTY_EMAIL,
  SPACE_BEAUTY_PHONE_DISPLAY,
  validateContactForm,
} from '../utils/formatters';

interface ContactSectionProps {
  locale: Locale;
  t: TranslationDictionary;
}

export function ContactSection({ locale, t }: ContactSectionProps) {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();
  const [values, setValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    whatsapp: '',
    subject: '',
    service: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormValues, string>>>({});
  const [readyUrl, setReadyUrl] = useState<string | null>(null);

  const serviceOptions = [
    ...SERVICES.map((s) => s.name[locale]),
    t.contact.extraOptions.products,
    t.contact.extraOptions.loyalty,
    t.contact.extraOptions.other,
  ];

  const handleChange = (field: keyof ContactFormValues, rawValue: string) => {
    const nextValue = field === 'whatsapp' ? formatPhoneMask(rawValue) : rawValue;
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    setReadyUrl(null);
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handlePrepare = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateContactForm(values);
    setErrors(validation);
    if (Object.keys(validation).length === 0) {
      setReadyUrl(buildWhatsAppUrl(formatContactWhatsAppMessage(values, locale)));
    }
  };

  return (
    <section
      id="contato"
      ref={ref}
      className={`reveal-section bg-[#0B0B0A] py-20 sm:py-24 lg:py-28 ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="mb-3 text-xs font-medium tracking-[0.22em] text-[#E5C76B] uppercase">
            {t.contact.eyebrow}
          </p>
          <h2 className="font-serif text-3xl font-medium leading-[1.1] tracking-tight text-[#F5F1E8] sm:text-4xl lg:text-[2.85rem]">
            {t.contact.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#A8A296] sm:text-base">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-5">
            <div className="border border-[#D4AF37]/18 bg-[#141413] p-6 sm:p-7">
              <h3 className="font-serif text-2xl font-medium text-[#F5F1E8]">
                {t.contact.channelsTitle}
              </h3>

              <div className="mt-5 space-y-4 text-sm">
                <a
                  href={buildWhatsAppUrl(
                    locale === 'pt-BR'
                      ? 'Olá, Space Beauty! Gostaria de falar com a equipe de atendimento.'
                      : locale === 'en-US'
                        ? 'Hello, Space Beauty! I would like to speak with your concierge team.'
                        : locale === 'es-ES'
                          ? '¡Hola, Space Beauty! Me gustaría hablar con el equipo de atención.'
                          : 'Bonjour, Space Beauty ! Je souhaite contacter votre équipe.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-[#E2DDD2] transition-colors hover:text-[#E5C76B]"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                  <div>
                    <p className="text-[11px] tracking-[0.12em] text-[#A8A296] uppercase">
                      {t.contact.whatsappLabel}
                    </p>
                    <p className="mt-0.5 font-medium tabular-nums">
                      {SPACE_BEAUTY_PHONE_DISPLAY}
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${SPACE_BEAUTY_EMAIL}`}
                  className="flex items-start gap-3 text-[#E2DDD2] transition-colors hover:text-[#E5C76B]"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                  <div>
                    <p className="text-[11px] tracking-[0.12em] text-[#A8A296] uppercase">
                      {t.contact.emailLabel}
                    </p>
                    <p className="mt-0.5 font-medium">{SPACE_BEAUTY_EMAIL}</p>
                  </div>
                </a>

                <div className="flex items-start gap-3 text-[#E2DDD2]">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                  <div>
                    <p className="text-[11px] tracking-[0.12em] text-[#A8A296] uppercase">
                      {t.contact.hoursLabel}
                    </p>
                    <p className="mt-0.5 leading-relaxed">{t.contact.hoursValue}</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="mb-4 font-serif text-2xl font-medium text-[#F5F1E8]">
                {t.contact.unitsTitle}
              </h3>
              <div className="space-y-3.5">
                {SALON_UNITS.map((unit) => (
                  <article
                    key={unit.id}
                    className="border border-[#D4AF37]/16 bg-[#141413] p-5 transition-colors hover:border-[#D4AF37]/38"
                  >
                    <div className="flex items-center gap-2 text-[#E5C76B]">
                      <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <h4 className="font-serif text-xl font-medium text-[#F5F1E8]">
                        {unit.name}
                      </h4>
                    </div>
                    <p className="mt-1.5 text-xs text-[#E5C76B]/90">{unit.floor[locale]}</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#A8A296]">
                      {unit.address} · {unit.neighborhood}
                    </p>
                    <p className="mt-2 text-xs text-[#D7D1C6] tabular-nums">
                      {unit.hours[locale]} · {unit.sundayHours[locale]}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>

          <div className="border border-[#D4AF37]/20 bg-[#141413] p-6 sm:p-8 lg:col-span-7">
            <h3 className="font-serif text-2xl font-medium text-[#F5F1E8] sm:text-3xl">
              {t.contact.formTitle}
            </h3>

            <form onSubmit={handlePrepare} noValidate className="mt-6 space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium tracking-[0.08em] text-[#A8A296] uppercase"
                  >
                    {t.contact.fields.name}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={values.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder={t.contact.fields.namePlaceholder}
                    className="w-full border border-[#D4AF37]/25 bg-[#0B0B0A] px-3.5 py-2.5 text-sm text-[#F5F1E8] placeholder:text-[#A8A296]/55"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium tracking-[0.08em] text-[#A8A296] uppercase"
                  >
                    {t.contact.fields.email}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder={t.contact.fields.emailPlaceholder}
                    className="w-full border border-[#D4AF37]/25 bg-[#0B0B0A] px-3.5 py-2.5 text-sm text-[#F5F1E8] placeholder:text-[#A8A296]/55"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-whatsapp"
                    className="mb-1.5 block text-xs font-medium tracking-[0.08em] text-[#A8A296] uppercase"
                  >
                    {t.contact.fields.whatsapp}
                  </label>
                  <input
                    id="contact-whatsapp"
                    type="tel"
                    inputMode="tel"
                    value={values.whatsapp}
                    onChange={(e) => handleChange('whatsapp', e.target.value)}
                    placeholder={t.contact.fields.whatsappPlaceholder}
                    className="w-full border border-[#D4AF37]/25 bg-[#0B0B0A] px-3.5 py-2.5 text-sm text-[#F5F1E8] placeholder:text-[#A8A296]/55 tabular-nums"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-service"
                    className="mb-1.5 block text-xs font-medium tracking-[0.08em] text-[#A8A296] uppercase"
                  >
                    {t.contact.fields.service}
                  </label>
                  <select
                    id="contact-service"
                    value={values.service}
                    onChange={(e) => handleChange('service', e.target.value)}
                    className="w-full border border-[#D4AF37]/25 bg-[#0B0B0A] px-3.5 py-2.5 text-sm text-[#F5F1E8]"
                  >
                    <option value="">{t.contact.fields.servicePlaceholder}</option>
                    {serviceOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-medium tracking-[0.08em] text-[#A8A296] uppercase"
                >
                  {t.contact.fields.subject}
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={values.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  placeholder={t.contact.fields.subjectPlaceholder}
                  className="w-full border border-[#D4AF37]/25 bg-[#0B0B0A] px-3.5 py-2.5 text-sm text-[#F5F1E8] placeholder:text-[#A8A296]/55"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium tracking-[0.08em] text-[#A8A296] uppercase"
                >
                  {t.contact.fields.message}
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={values.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder={t.contact.fields.messagePlaceholder}
                  className="w-full resize-none border border-[#D4AF37]/25 bg-[#0B0B0A] px-3.5 py-2.5 text-sm text-[#F5F1E8] placeholder:text-[#A8A296]/55"
                />
              </div>

              {Object.keys(errors).length > 0 && (
                <p role="alert" className="text-xs text-[#E5C76B]">
                  {t.contact.validationError}
                </p>
              )}

              {readyUrl ? (
                <div className="space-y-3 border border-[#D4AF37]/35 bg-[#0B0B0A] p-4">
                  <p className="text-xs text-[#E2DDD2]">{t.contact.successNotice}</p>
                  <a
                    href={readyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="gold-shimmer-btn inline-flex w-full items-center justify-center gap-2 bg-[#D4AF37] px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#0B0B0A] uppercase hover:bg-[#E5C76B]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>{t.contact.submitButton}</span>
                  </a>
                </div>
              ) : (
                <button
                  type="submit"
                  className="gold-shimmer-btn inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-[#D4AF37] px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#0B0B0A] uppercase hover:bg-[#E5C76B]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{t.contact.submitButton}</span>
                </button>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
