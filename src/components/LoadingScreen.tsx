import { useEffect, useState } from 'react';
import { BRAND_ASSETS } from '../data/catalog';

interface LoadingScreenProps {
  visible: boolean;
  label: string;
  onComplete?: () => void;
}

const PRELOAD_DURATION_MS = 1450;
const COMPLETE_HOLD_MS = 220;

export function LoadingScreen({ visible, label, onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible) return;

    let rafId = 0;
    let holdTimer = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const linear = Math.min(1, elapsed / PRELOAD_DURATION_MS);
      // Smooth ease-out curve for a refined luxury cadence ending cleanly at 100%.
      const eased = 1 - Math.pow(1 - linear, 2.2);
      const nextValue = Math.round(eased * 100);
      setProgress(nextValue);

      if (linear < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setProgress(100);
        holdTimer = window.setTimeout(() => {
          onComplete?.();
        }, COMPLETE_HOLD_MS);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(holdTimer);
    };
  }, [visible, onComplete]);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-hidden={!visible}
      className={`fixed inset-0 z-[70] flex items-center justify-center overflow-hidden bg-[#0B0B0A] transition-opacity duration-600 ${
        visible ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      <img
        src={BRAND_ASSETS.preloaderStudio}
        alt=""
        aria-hidden="true"
        loading="eager"
        decoding="sync"
        fetchPriority="high"
        className={`absolute inset-0 h-full w-full object-cover object-center transition-transform duration-[1800ms] ease-out ${
          visible ? 'scale-100' : 'scale-105'
        }`}
        referrerPolicy="no-referrer"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#0B0B0A]/58"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(11,11,10,0.82)_0%,rgba(11,11,10,0.52)_52%,rgba(11,11,10,0.88)_100%)]"
      />

      <div className="relative z-10 flex w-full max-w-md flex-col items-center px-6 text-center">
        <img
          src={BRAND_ASSETS.horizontalLogo}
          alt="Space Beauty — Espaço de Beleza Premium"
          loading="eager"
          decoding="sync"
          className="h-auto w-[min(320px,74vw)] object-contain drop-shadow-[0_12px_32px_rgba(0,0,0,0.72)]"
          referrerPolicy="no-referrer"
        />

        <div className="mt-8 w-52 sm:w-64">
          <div className="h-[2px] w-full overflow-hidden bg-[#D4AF37]/22">
            <div
              className="h-full bg-gradient-to-r from-[#9C7C38] via-[#D4AF37] to-[#E5C76B] transition-[width] duration-75 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="mt-4 flex items-center justify-center gap-3">
            <p className="font-serif text-sm tracking-[0.26em] text-[#F5F1E8] uppercase sm:text-[15px]">
              {label}
            </p>
            <span
              data-testid="preloader-percent"
              className="font-sans text-sm font-semibold tracking-[0.1em] text-[#E5C76B] tabular-nums sm:text-[15px]"
            >
              {progress}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
