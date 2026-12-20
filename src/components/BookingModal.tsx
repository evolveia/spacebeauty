import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { TranslationDictionary } from '../i18n/translations';
import type { Locale, ServiceId } from '../types';
import { BookingPanel } from './BookingPanel';

interface BookingModalProps {
  open: boolean;
  onClose: () => void;
  locale: Locale;
  t: TranslationDictionary;
  selectedServices: ServiceId[];
  onToggleService: (serviceId: ServiceId) => void;
}

export function BookingModal({
  open,
  onClose,
  locale,
  t,
  selectedServices,
  onToggleService,
}: BookingModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.booking.title}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#0B0B0A]/82 p-4 backdrop-blur-xs sm:items-center sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="sb-scrollbar relative my-auto max-h-[92vh] w-full max-w-5xl overflow-y-auto border border-[#D4AF37]/30 bg-[#0B0B0A] p-5 sm:p-8"
      >
        <div className="mb-6 flex items-start justify-between gap-4 border-b border-[#D4AF37]/18 pb-5">
          <div>
            <p className="text-xs font-medium tracking-[0.22em] text-[#E5C76B] uppercase">
              {t.booking.eyebrow}
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-medium text-[#F5F1E8]">
              {t.booking.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.booking.closeModal}
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center border border-[#D4AF37]/25 bg-[#141413] text-[#A8A296] transition-colors hover:border-[#D4AF37] hover:text-[#F5F1E8]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <BookingPanel
          idPrefix="modal-booking"
          locale={locale}
          t={t}
          selectedServices={selectedServices}
          onToggleService={onToggleService}
        />
      </div>
    </div>
  );
}
