import { useState } from 'react';

interface LazyImageProps {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
}

function LazyImage({
  src,
  alt,
  className = '',
  imageClassName = '',
  priority = false
}: LazyImageProps): JSX.Element {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div
        className={`absolute inset-0 bg-gradient-to-br from-slate-200 via-white to-slate-200 transition duration-500 dark:from-white/10 dark:via-white/5 dark:to-white/10 ${
          loaded ? 'opacity-0' : 'animate-pulse opacity-100'
        }`}
      />
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={`transition duration-700 ${loaded ? 'scale-100 opacity-100' : 'scale-[1.02] opacity-0'} ${imageClassName}`}
      />
    </div>
  );
}

export default LazyImage;
