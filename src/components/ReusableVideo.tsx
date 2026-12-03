import { useEffect, useRef, useState } from 'react';
import { SafeEditorialImage } from './SafeEditorialImage';

interface ReusableVideoProps {
  src: string;
  posterUrl: string;
  posterAlt: string;
  className?: string;
  mediaClassName?: string;
  loop?: boolean;
  autoPlay?: boolean;
  muted?: boolean;
  onEnded?: () => void;
  onVideoUnavailable?: () => void;
  fallbackTitle?: string;
}

/**
 * Video-first media container.
 * Streams a 4K MP4 asset (e.g. /media/shepower-opening-door.mp4 or /media/shepower-hero.mp4)
 * when present, and falls back deterministically to the high-resolution editorial poster
 * without broken frames if the MP4 master is not yet mounted.
 */
export function ReusableVideo({
  src,
  posterUrl,
  posterAlt,
  className = '',
  mediaClassName = '',
  loop = true,
  autoPlay = true,
  muted = true,
  onEnded,
  onVideoUnavailable,
  fallbackTitle = 'SHE POWER SUMMIT 2027',
}: ReusableVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [usePosterFallback, setUsePosterFallback] = useState(false);

  useEffect(() => {
    setUsePosterFallback(false);
    let cancelled = false;

    async function verifyVideoAsset() {
      if (!src) {
        setUsePosterFallback(true);
        onVideoUnavailable?.();
        return;
      }
      try {
        const res = await fetch(src, { method: 'HEAD' });
        const contentType = res.headers.get('content-type') || '';
        if (!res.ok || !contentType.includes('video')) {
          if (!cancelled) {
            setUsePosterFallback(true);
            onVideoUnavailable?.();
          }
        }
      } catch {
        if (!cancelled) {
          setUsePosterFallback(true);
          onVideoUnavailable?.();
        }
      }
    }

    verifyVideoAsset();
    return () => {
      cancelled = true;
    };
  }, [src, onVideoUnavailable]);

  if (usePosterFallback) {
    return (
      <SafeEditorialImage
        src={posterUrl}
        alt={posterAlt}
        loading="eager"
        fetchPriority="high"
        className={className}
        imgClassName={mediaClassName}
        fallbackTitle={fallbackTitle}
      />
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#092A49] ${className}`}>
      <video
        ref={videoRef}
        src={src}
        poster={posterUrl}
        autoPlay={autoPlay}
        muted={muted}
        loop={loop}
        playsInline
        preload="metadata"
        onEnded={onEnded}
        onError={() => {
          setUsePosterFallback(true);
          onVideoUnavailable?.();
        }}
        className={`h-full w-full object-cover ${mediaClassName}`}
      />
    </div>
  );
}
