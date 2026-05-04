'use client';

import { useEffect, useState, useCallback } from 'react';
import Image from 'next/image';
import { useImageCache } from '@/hooks/useImageCache';

interface OptimizedThemeImageProps {
  lightSrc: string;
  darkSrc: string;
  isDarkMode: boolean;
  alt: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
  sizes?: string;
  onLoad?: () => void;
  onError?: () => void;
  preloadBoth?: boolean;
  /** Skip `/_next/image` optimizer (helps wide partner PNGs avoid odd scaling / stale transforms). */
  unoptimized?: boolean;
}

const OptimizedThemeImage = ({
  lightSrc,
  darkSrc,
  isDarkMode,
  alt,
  width,
  height,
  className = '',
  priority = false,
  sizes,
  onLoad,
  onError,
  preloadBoth = true,
  unoptimized = false,
}: OptimizedThemeImageProps) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const { imageUrl, isLoading } = useImageCache({
    lightImage: lightSrc,
    darkImage: darkSrc,
    isDarkMode,
    preloadBoth
  });

  const handleLoad = useCallback(() => {
    setImageLoaded(true);
    onLoad?.();
  }, [onLoad]);

  const handleError = useCallback(() => {
    console.error(`Failed to load image: ${imageUrl}`);
    setImageError(true);
    onError?.();
  }, [imageUrl, onError]);

  useEffect(() => {
    setImageLoaded(false);
    setImageError(false);
  }, [imageUrl]);

  /** Never size the skeleton with intrinsic `width`/`height` — large partner PNGs (e.g. 1080×1350) overflow the cell and break clipping (looks like a white slab + “bleed” from the next logo). */
  const showBlurPlaceholder = !unoptimized;
  const blurProps = showBlurPlaceholder
    ? ({
        placeholder: 'blur' as const,
        blurDataURL:
          'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkrHB0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q==',
      } as const)
    : ({ placeholder: 'empty' as const } as const);

  return (
    <div className="relative inline-flex max-h-full min-h-0 min-w-0 max-w-full shrink-0 overflow-hidden">
      {(isLoading || !imageLoaded) && !imageError && (
        <div
          className="pointer-events-none absolute inset-0 z-[1] max-h-full max-w-full animate-pulse bg-gradient-to-r from-muted/20 via-muted/30 to-muted/20"
          aria-hidden
        />
      )}

      <Image
        src={imageUrl}
        alt={alt}
        width={width}
        height={height}
        className={`relative z-[2] transition-opacity duration-300 ${
          imageLoaded && !imageError ? 'opacity-100' : 'opacity-0'
        } ${className}`}
        priority={priority}
        sizes={sizes}
        onLoad={handleLoad}
        onError={handleError}
        unoptimized={unoptimized}
        quality={90}
        {...blurProps}
      />

      {imageError && (
        <div className="absolute inset-0 z-[1] flex max-h-full max-w-full items-center justify-center bg-muted/10 px-2">
          <span className="text-center text-xs text-foreground/40">Failed to load</span>
        </div>
      )}
    </div>
  );
};

export default OptimizedThemeImage;
