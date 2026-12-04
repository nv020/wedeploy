import type { CSSProperties } from 'react';
import type { PageImage } from '@/data/page-images';

export function EditorialPhoto({ photo, priority = false, decorative = false, sizes = '(min-width: 1024px) 42vw, (min-width: 768px) 50vw, calc(100vw - 2rem)' }: { photo: PageImage; priority?: boolean; decorative?: boolean; sizes?: string }) {
  return <img
    className="editorial-photo"
    src={photo.src}
    srcSet={photo.srcSet}
    sizes={photo.srcSet ? sizes : undefined}
    alt={decorative ? '' : photo.alt}
    width={photo.width}
    height={photo.height}
    loading={priority ? 'eager' : 'lazy'}
    fetchPriority={priority ? 'high' : undefined}
    decoding="async"
    style={{ '--photo-position': photo.position ?? '50% 50%', '--photo-mobile-position': photo.mobilePosition ?? photo.position ?? '50% 50%' } as CSSProperties}
  />;
}
