import manifest from '../../public/images/p/images.json';

interface Entry {
  width: number;
  height: number;
  by_format: { avif: number[]; webp: number[] };
}

const images = manifest as Record<string, Entry>;
const set = (name: string, f: 'avif' | 'webp') =>
  images[name].by_format[f].map((w) => `/images/p/${name}-${w}.${f} ${w}w`).join(', ');

/** An approved image from the pre-build export (public/images/p): AVIF first, WebP fallback. */
export function Picture({
  name,
  alt,
  sizes,
  eager = false,
  priority = false,
}: {
  name: string;
  alt: string;
  sizes: string;
  eager?: boolean;
  priority?: boolean;
}) {
  const e = images[name];
  if (!e) throw new Error(`image ${name} is not in the approved export`);
  return (
    <picture>
      <source type="image/avif" srcSet={set(name, 'avif')} sizes={sizes} />
      <img
        src={`/images/p/${name}-${e.by_format.webp[0]}.webp`}
        srcSet={set(name, 'webp')}
        sizes={sizes}
        width={e.width}
        height={e.height}
        alt={alt}
        loading={eager || priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
      />
    </picture>
  );
}
