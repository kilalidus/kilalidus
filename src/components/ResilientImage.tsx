import { memo, useState } from 'react';
import { MaterialIcon } from './MaterialIcon';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackIcon?: string;
  variant?: 'light' | 'dark' | 'logo';
  eager?: boolean;
}

export const ResilientImage = memo(function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  fallbackIcon = 'deployed_code',
  variant = 'light',
  eager = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    if (variant === 'logo') {
      return (
        <div
          className={`inline-flex items-center gap-2.5 px-1 py-1 ${className}`}
          aria-label={alt}
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded bg-light-primary text-light-on-primary font-display font-extrabold text-title-md shrink-0">
            K
          </span>
          <span className="font-display font-extrabold text-headline-sm tracking-tight whitespace-nowrap">
            Kilalidus
          </span>
        </div>
      );
    }

    const bgClass =
      variant === 'dark'
        ? 'bg-dark-surface-container text-dark-on-surface border border-dark-outline-variant'
        : 'bg-light-surface-container text-light-on-surface border border-light-outline-variant';

    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 p-6 text-center ${bgClass} ${className}`}
      >
        <MaterialIcon name={fallbackIcon} className="text-display-md text-light-primary" />
        <span className="font-mono text-mono-sm text-light-on-surface-variant">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={eager ? 'high' : undefined}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
});
