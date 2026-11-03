import type { ImageLoaderProps } from 'next/image'

// Resize Sanity images on Sanity's CDN instead of the host's image optimizer,
// so no platform image transformations are consumed.
export default function sanityLoader({ src, width, quality }: ImageLoaderProps) {
  if (!src.startsWith('https://cdn.sanity.io/')) {
    return src
  }

  const url = new URL(src)
  // Never ask for more than the original width (encoded in the asset filename
  // as "-2000x1125.jpg"); upscaled images are bigger and look no sharper.
  const originalWidth = Number(url.pathname.match(/-(\d+)x\d+\.\w+$/)?.[1])
  url.searchParams.set('w', String(originalWidth ? Math.min(width, originalWidth) : width))
  url.searchParams.set('q', String(quality || 75))
  if (!url.searchParams.has('auto')) {
    url.searchParams.set('auto', 'format')
  }
  return url.toString()
}
