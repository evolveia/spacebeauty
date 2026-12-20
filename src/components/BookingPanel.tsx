import { useMemo, useState } from 'react';
import { Calendar, Check, Clock, MapPin, MessageCircle } from 'lucide-react';
import { AVAILABLE_TIME_SLOTS, SALON_UNITS, SERVICES } from '../data/catalog';
import type { TranslationDictionary } from '../i18n/translations';
import type { BookingFormValues, Locale, ServiceId, UnitId } from '../types';
import {
  buildWhatsAppUrl,
  calculateBookingTotal,
  formatBookingWhatsAppMessage,
  formatCurrency,
  formatPhoneMask,
  validateBookingForm,
} from '../utils/formatters';

interface BookingPanelProps {
  locale: Locale;
  t: TranslationDictionary;
  selectedServices: ServiceId[];
  onToggleService: (serviceId: ServiceId) => void;
  idPrefix: string;
}

function getTodayIso(): string {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offset).toISOString().split('T')[0];
}

export function BookingPanel({
  locale,
  t,
  selectedServices,
  onToggleService,
  idPrefix,
}: BookingPanelProps) {
  const [unitId, setUnitId] = useState<UnitId>('boulevard');
  const [date, setDate] = useState<string>(getTodayIso);
  const [time, setTime] = useState<string>('15:00');
  const [clientName, setClientName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Partial<Record<keyof BookingFormValues, string>>>({});
  const [confirmed, setConfirmed] = useState(false);

  const { selected, totalPrice, totalDuration } = useMemo(
    () => calculateBookingTotal(selectedServices, SERVICES),
    [selectedServices],
  );

  const formValues: BookingFormValues = {
    serviceIds: selectedServices,
    unitId,
    date,
    time,
    clientName,
    whatsapp,
    notes,
  };

  const formattedMessage = useMemo(
    () => formatBookingWhatsAppMessage(formValues, SERVICES, SALON_UNITS, locale),
    [formValues, locale],
  );

  const waUrl = buildWhatsAppUrl(formattedMessage);

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateBookingForm(formValues);
    setErrors(validation);
    if (Object.keys(validation).length === 0) {
      setConfirmed(true);
    }
  };

  const selectedUnit = SALON_UNITS.find((u) => u.id === unitId) ?? SALON_UNITS[0];

  if (confirmed) {
    return (
      <div className="border border-[#D4AF37]/45 bg-[#141413] p-6 sm:p-8">
        <div className="flex items-center gap-3 text-[#E5C76B]">
          <span className="flex h-8 w-8 items-center justify-center border border-[#D4AF37] bg-[#D4AF37]/15">
            <Check className="h-4 w-4" aria-hidden="true" />
          </span>
          <h3 className="font-serif text-2xl font-medium text-[#F5F1E8] sm:text-3xl">
            {t.booking.confirmationTitle}
          </h3>
        </div>
        <p className="mt-2.5 text-sm text-[#A8A296]">{t.booking.confirmationSubtitle}</p>

        <div className="mt-6 grid gap-4 border-y border-[#D4AF37]/16 py-5 text-sm sm:grid-cols-2">
          <div>
            <p className="text-[11px] tracking-[0.12em] text-[#A8A296] uppercase">
              {t.booking.nameLabel}
            </p>
            <p className="mt-1 font-medium text-[#F5F1E8]">{clientName}</p>
          </div>
          <div>
            <p className="text-[11px] tracking-[0.12em] text-[#A8A296] uppercase">
              {t.booking.whatsappLabel}
            </p>
            <p className="mt-1 font-medium text-[#F5F1E8] tabular-nums">{whatsapp}</p>
          </div>
          <div>
            <p className="text-[11px] tracking-[0.12em] text-[#A8A296] uppercase">
              {t.booking.unitLabel}
            </p>
            <p className="mt-1 font-medium text-[#F5F1E8]">{selectedUnit.name}</p>
          </div>
          <div>
            <p className="text-[11px] tracking-[0.12em] text-[#A8A296] uppercase">
              {t.booking.dateLabel} · {t.booking.timeLabel}
            </p>
            <p className="mt-1 font-medium text-[#F5F1E8] tabular-nums">
              {date} · {time}
            </p>
          </div>
        </div>

        <ul className="mt-5 space-y-2 text-sm text-[#E2DDD2]">
          {selected.map((service) => (
            <li key={service.id} className="flex items-center justify-between gap-4">
              <span>{service.name[locale]}</span>
              <span className="text-[#E5C76B] tabular-nums">
                {formatCurrency(service.startingPrice, locale)}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex items-baseline justify-between border-t border-[#D4AF37]/16 pt-4">
          <span className="text-xs tracking-[0.12em] text-[#A8A296] uppercase">
            {t.booking.estimatedTotal} (~{totalDuration} {t.services.minutesUnit})
          </span>
          <span className="font-serif text-2xl font-semibold text-[#E5C76B] tabular-nums">
            {formatCurrency(totalPrice, locale)}
          </span>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-testid={`${idPrefix}-whatsapp-link`}
            className="gold-shimmer-btn inline-flex flex-1 items-center justify-center gap-2 bg-[#D4AF37] px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#0B0B0A] uppercase hover:bg-[#E5C76B] whitespace-nowrap"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>{t.booking.sendWhatsAppButton}</span>
          </a>
          <button
            type="button"
            onClick={() => setConfirmed(false)}
            className="cursor-pointer border border-[#D4AF37]/35 px-5 py-3.5 text-xs font-semibold tracking-[0.12em] text-[#F5F1E8] uppercase transition-colors hover:border-[#E5C76B] hover:text-[#E5C76B] whitespace-nowrap"
          >
            {t.booking.editButton}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleConfirm}
      noValidate
      className="grid gap-8 lg:grid-cols-12 lg:items-start"
    >
      <div className="space-y-8 lg:col-span-8">
        <div>
          <h3 className="font-serif text-xl font-medium text-[#F5F1E8] sm:text-2xl">
            {t.booking.stepServices}
          </h3>
          <p className="mt-1 text-xs text-[#A8A296]">{t.booking.selectServicesHint}</p>

          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => {
              const active = selectedServices.includes(service.id);
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => {
                    onToggleService(service.id);
                    if (errors.serviceIds) {
                      setErrors((prev) => ({ ...prev, serviceIds: undefined }));
                    }
                  }}
                  aria-pressed={active}
                  className={`flex cursor-pointer flex-col items-start border p-3.5 text-left transition-colors ${
                    active
                      ? 'border-[#D4AF37] bg-[#D4AF37]/14 text-[#F5F1E8]'
                      : 'border-[#D4AF37]/18 bg-[#141413] text-[#D7D1C6] hover:border-[#D4AF37]/45'
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span className="font-serif text-lg font-medium leading-tight">
                      {service.name[locale]}
                    </span>
                    {active && (
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#E5C76B]" aria-hidden="true" />
                    )}
                  </div>
                  <span className="mt-1 text-xs text-[#E5C76B] tabular-nums">
                    {formatCurrency(service.startingPrice, locale)} · {service.durationMinutes}{' '}
                    {t.services.minutesUnit}
                  </span>
                </button>
              );
            })}
          </div>
          {errors.serviceIds && (
            <p role="alert" className="mt-2 text-xs text-[#E5C76B]">
              {t.booking.errors.services}
            </p>
          )}
        </div>

        <div className="border-t border-[#D4AF37]/14 pt-7">
          <h3 className="font-serif text-xl font-medium text-[#F5F1E8] sm:text-2xl">
            {t.booking.stepDetails}
          </h3>

          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {SALON_UNITS.map((unit) => {
              const active = unit.id === unitId;
              return (
                <button
                  key={unit.id}
                  type="button"
                  onClick={() => setUnitId(unit.id)}
                  aria-pressed={active}
                  className={`flex cursor-pointer flex-col items-start border p-3.5 text-left transition-colors ${
                    active
                      ? 'border-[#D4AF37] bg-[#D4AF37]/14'
                      : 'border-[#D4AF37]/18 bg-[#141413] hover:border-[#D4AF37]/45'
                  }`}
                >
                  <div className="flex items-center gap-1.5 text-[#E5C76B]">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="text-xs font-semibold tracking-[0.04em]">{unit.name}</span>
                  </div>
                  <span className="mt-1 text-xs text-[#A8A296]">{unit.floor[locale]}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor={`${idPrefix}-date`}
                className="mb-1.5 flex items-center gap-1.5 text-xs font-medium tracking-[0.08em] text-[#A8A296] uppercase"
              >
                <Calendar className="h-3.5 w-3.5 text-[#E5C76B]" aria-hidden="true" />
                <span>{t.booking.dateLabel}</span>
              </label>
              <input
                id={`${idPrefix}-date`}
                type="date"
                min={getTodayIso()}
                value={date}
                onChange={(e) => {
                  setDate(e.target.value);
                  if (errors.date) setErrors((prev) => ({ ...prev, date: undefined }));
                }}
                className="w-full border border-[#D4AF37]/25 bg-[#141413] px-3.5 py-2.5 text-sm text-[#F5F1E8] [color-scheme:dark] tabular-nums"
              />
              {errors.date && (
                <p role="alert" className="mt-1.5 text-xs text-[#E5C76B]">
                  {t.booking.errors.date}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium tracking-[0.08em] text-[#A8A296] uppercase">
                <Clock className="h-3.5 w-3.5 text-[#E5C76B]" aria-hidden="true" />
                <span>{t.booking.timeLabel}</span>
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                {AVAILABLE_TIME_SLOTS.map((slot) => {
                  const active = slot === time;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => {
                        setTime(slot);
                        if (errors.time) setErrors((prev) => ({ ...prev, time: undefined }));
                      }}
                      aria-pressed={active}
                      className={`cursor-pointer border py-2 text-xs font-medium tabular-nums transition-colors ${
                        active
                          ? 'border-[#D4AF37] bg-[#D4AF37] text-[#0B0B0A]'
                          : 'border-[#D4AF37]/18 bg-[#141413] text-[#F5F1E8] hover:border-[#D4AF37]/45'
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
              {errors.time && (
                <p role="alert" className="mt-1.5 text-xs text-[#E5C76B]">
                  {t.booking.errors.time}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-[#D4AF37]/14 pt-7">
          <h3 className="font-serif text-xl font-medium text-[#F5F1E8] sm:text-2xl">
            {t.booking.stepContact}
          </h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor={`${idPrefix}-name`}
                className="mb-1.5 block text-xs font-medium tracking-[0.08em] text-[#A8A296] uppercase"
              >
                {t.booking.nameLabel}
              </label>
              <input
                id={`${idPrefix}-name`}
                type="text"
                value={clientName}
                onChange={(e) => {
                  setClientName(e.target.value);
                  if (errors.clientName) setErrors((prev) => ({ ...prev, clientName: undefined }));
                }}
                placeholder={t.booking.namePlaceholder}
                className="w-full border border-[#D4AF37]/25 bg-[#141413] px-3.5 py-2.5 text-sm text-[#F5F1E8] placeholder:text-[#A8A296]/55"
              />
              {errors.clientName && (
                <p role="alert" className="mt-1.5 text-xs text-[#E5C76B]">
                  {t.booking.errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor={`${idPrefix}-whatsapp`}
                className="mb-1.5 block text-xs font-medium tracking-[0.08em] text-[#A8A296] uppercase"
              >
                {t.booking.whatsappLabel}
              </label>
              <input
                id={`${idPrefix}-whatsapp`}
                type="tel"
                inputMode="tel"
                value={whatsapp}
                onChange={(e) => {
                  setWhatsapp(formatPhoneMask(e.target.value));
                  if (errors.whatsapp) setErrors((prev) => ({ ...prev, whatsapp: undefined }));
                }}
                placeholder={t.booking.whatsappPlaceholder}
                className="w-full border border-[#D4AF37]/25 bg-[#141413] px-3.5 py-2.5 text-sm text-[#F5F1E8] placeholder:text-[#A8A296]/55 tabular-nums"
              />
              {errors.whatsapp && (
                <p role="alert" className="mt-1.5 text-xs text-[#E5C76B]">
                  {t.booking.errors.whatsapp}
                </p>
              )}
            </div>
          </div>

          <div className="mt-4">
            <label
              htmlFor={`${idPrefix}-notes`}
              className="mb-1.5 block text-xs font-medium tracking-[0.08em] text-[#A8A296] uppercase"
            >
              {t.booking.notesLabel}
            </label>
            <textarea
              id={`${idPrefix}-notes`}
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={t.booking.notesPlaceholder}
              className="w-full resize-none border border-[#D4AF37]/25 bg-[#141413] px-3.5 py-2.5 text-sm text-[#F5F1E8] placeholder:text-[#A8A296]/55"
            />
          </div>
        </div>
      </div>

      <aside className="border border-[#D4AF37]/25 bg-[#141413] p-6 lg:sticky lg:top-24 lg:col-span-4">
        <h3 className="font-serif text-2xl font-medium text-[#F5F1E8]">
          {t.booking.summaryTitle}
        </h3>

        <div className="mt-4 space-y-2 text-xs text-[#A8A296]">
          <p className="flex items-center gap-2 text-[#E2DDD2]">
            <MapPin className="h-3.5 w-3.5 text-[#E5C76B]" aria-hidden="true" />
            <span>{selectedUnit.name}</span>
          </p>
          <p className="flex items-center gap-2 tabular-nums">
            <Calendar className="h-3.5 w-3.5 text-[#E5C76B]" aria-hidden="true" />
            <span>
              {date} · {time}
            </span>
          </p>
        </div>

        <div className="mt-5 border-y border-[#D4AF37]/16 py-4">
          {selected.length === 0 ? (
            <p className="text-xs text-[#A8A296]">{t.booking.noServicesSelected}</p>
          ) : (
            <ul className="space-y-2.5 text-sm">
              {selected.map((service) => (
                <li key={service.id} className="flex items-center justify-between gap-3">
                  <span className="text-[#F5F1E8]">{service.name[locale]}</span>
                  <span className="shrink-0 text-[#E5C76B] tabular-nums">
                    {formatCurrency(service.startingPrice, locale)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-4 space-y-2">
          <div className="flex items-center justify-between text-xs text-[#A8A296]">
            <span>{t.booking.estimatedDuration}</span>
            <span className="tabular-nums">
              ~{totalDuration} {t.services.minutesUnit}
            </span>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-xs tracking-[0.08em] text-[#A8A296] uppercase">
              {t.booking.estimatedTotal}
            </span>
            <span
              data-testid={`${idPrefix}-total`}
              className="font-serif text-3xl font-semibold text-[#E5C76B] tabular-nums"
            >
              {formatCurrency(totalPrice, locale)}
            </span>
          </div>
        </div>

        <button
          type="submit"
          className="gold-shimmer-btn mt-6 flex w-full cursor-pointer items-center justify-center gap-2 bg-[#D4AF37] px-5 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#0B0B0A] uppercase hover:bg-[#E5C76B]"
        >
          <span>{t.booking.confirmButton}</span>
        </button>
      </aside>
    </form>
  );
}
