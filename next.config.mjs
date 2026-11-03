/** @type {import('next').NextConfig} */
const config = {
  images: {
    // All images are resized by Sanity's CDN (see sanity.loader.ts), so the
    // built-in /_next/image optimizer is never used. No remotePatterns are
    // allowed, which makes /_next/image reject any external URL and prevents
    // others from abusing it to rack up image transformations.
    loader: 'custom',
    loaderFile: './src/sanity/lib/sanity.loader.ts',
    remotePatterns: [],
    // Fewer breakpoints = fewer distinct variants requested from the CDN.
    deviceSizes: [640, 828, 1200, 1920, 2560],
    imageSizes: [128, 256, 384],
  },
}

export default config
