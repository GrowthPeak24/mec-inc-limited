import type { NextConfig } from 'next';

const config: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [360, 640, 768, 1024, 1280, 1536, 1920],
    imageSizes: [96, 160, 240, 320, 480],
  },
  experimental: {
    optimizePackageImports: ['react-hook-form', 'zod'],
  },
  async redirects() {
    // Case studies that were merged or renamed when their copy was corrected.
    return [
      {
        source: '/portfolio/geddes-refrigeration-summer-sale',
        destination: '/portfolio/grl-cool-fi-di-summer',
        permanent: true,
      },
      {
        source: '/portfolio/mcintosh-bedding-showroom',
        destination: '/portfolio/mcintosh-bedding-booth',
        permanent: true,
      },
    ];
  },
  async headers() {
    // CSP for a first-party marketing site: no third-party scripts. Server
    // Actions post same-origin. `'unsafe-inline'` remains on script-src
    // because Next.js hydrates via inline JSON payload scripts and Turbopack
    // has no nonce/hash pipeline configured. Tighten to nonce-based
    // `'strict-dynamic'` via middleware if/when a third-party script
    // (analytics, chat widget) is added.
    //
    // `'unsafe-eval'` is added ONLY outside production: React's development
    // build needs eval() for debugging features, and without it the dev server
    // serves HTML that never hydrates (see CLAUDE.md). Production and Vercel
    // preview builds run with NODE_ENV=production and emit the strict header
    // unchanged.
    //
    // `connect-src` permits *.supabase.co so the browser DesignUploadField
    // can PUT files to Supabase Storage directly with the publishable anon
    // key. `img-src` includes it too so the post-upload public URL preview
    // renders. Without these, uploads silently fail with the generic
    // "Upload failed. Please try again, or attach later via email." toast.
    const dev = process.env.NODE_ENV !== 'production';
    const csp = [
      "default-src 'self'",
      `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ''}`,
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https://*.supabase.co",
      "font-src 'self' data:",
      "connect-src 'self' https://*.supabase.co wss://*.supabase.co",
      // OpenStreetMap embed on /contact. Keyless, so no map API key is needed;
      // without this the iframe falls back to default-src 'self' and renders blank.
      "frame-src 'self' https://www.openstreetmap.org",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "object-src 'none'",
      'upgrade-insecure-requests',
    ].join('; ');
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Content-Security-Policy', value: csp },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
        ],
      },
    ];
  },
};

export default config;
