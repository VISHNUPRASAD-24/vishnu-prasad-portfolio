import { useState } from 'react';
import { Layers } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
  containerClassName?: string;
}

export function EditorialImage({
  src,
  alt,
  fallbackTitle,
  className = '',
  containerClassName = '',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#EFECE6] text-[#3D3D3A] p-8 text-center ${containerClassName}`}
        role="img"
        aria-label={alt}
      >
        <Layers className="w-7 h-7 mb-3 text-[#6C6B66]" strokeWidth={1.5} aria-hidden="true" />
        <span className="font-serif text-lg tracking-tight text-[#111110]">
          {fallbackTitle}
        </span>
        <span className="mt-1 text-xs text-[#6C6B66]">Visual Preview</span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#EFECE6] ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    </div>
  );
}
