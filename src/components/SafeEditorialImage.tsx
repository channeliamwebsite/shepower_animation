import { useState } from 'react';

interface SafeEditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
  fallbackTitle?: string;
  fallbackSubtitle?: string;
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function SafeEditorialImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  loading = 'lazy',
  fallbackTitle = 'SHE POWER SUMMIT 2027',
  fallbackSubtitle = 'Channeliam Editorial Archive',
  fetchPriority = 'auto',
}: SafeEditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative flex flex-col justify-between overflow-hidden bg-[#010080] p-6 text-white ${className}`}
        role="img"
        aria-label={alt}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 80% 20%, #007DFF 0%, transparent 55%), linear-gradient(135deg, #002BFE 0%, #010080 100%)',
          }}
        />
        <span className="relative z-10 font-mono text-[11px] uppercase tracking-[0.2em] text-white/70">
          {fallbackSubtitle}
        </span>
        <p className="relative z-10 font-serif text-2xl font-medium tracking-tight text-white">
          {fallbackTitle}
        </p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#F7F8FC] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding={loading === 'eager' ? 'sync' : 'async'}
        fetchPriority={fetchPriority}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
