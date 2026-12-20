import { useState } from 'react';
import { BRAND_ASSETS } from '../data/catalog';
import { computeCropTransform } from '../utils/media';

interface LazyImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  objectPosition?: string;
  scale?: number;
  priority?: boolean;
}

export function LazyImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  objectPosition = '50% 50%',
  scale = 1,
  priority = false,
}: LazyImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const transformValue = computeCropTransform(objectPosition, scale);

  return (
    <div className={`relative overflow-hidden bg-[#1B1A18] ${containerClassName}`}>
      {!loaded && !failed && (
        <div
          className="absolute inset-0 animate-pulse bg-gradient-to-br from-[#141413] via-[#1F1D19] to-[#141413]"
          aria-hidden="true"
        />
      )}

      {failed ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#141413] via-[#1B1A18] to-[#0B0B0A] p-6 text-center">
          <img
            src={BRAND_ASSETS.monogram}
            alt="Space Beauty"
            className="h-12 w-12 object-contain opacity-65"
            referrerPolicy="no-referrer"
          />
          <span className="font-serif text-sm tracking-wide text-[#A8A296]">{alt}</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover transition-opacity duration-700 ease-out ${
            loaded ? 'opacity-100' : 'opacity-0'
          } ${className}`}
          style={{
            objectPosition: scale > 1 ? '50% 50%' : objectPosition,
            transformOrigin: 'center center',
            transform: scale > 1 ? transformValue : undefined,
          }}
        />
      )}
    </div>
  );
}
