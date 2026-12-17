import { useState } from 'react';
import { Music } from 'lucide-react';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SafeImage({ src, alt, className = '', fallbackTitle }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EFE9DE] to-[#E2D8C7] text-stone-600 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Music className="w-8 h-8 text-amber-800/70 mb-2" />
        <span className="font-display text-sm font-medium text-stone-800">{fallbackTitle || alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
