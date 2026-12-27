/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Allow an isolated production preview alongside the running dev server.
  distDir: process.env.PORTFOLIO_BUILD_DIR || '.next',
  async redirects() {
    return [
      { source: '/dive', destination: 'https://rillion.randyren.org/', permanent: true },
      { source: '/dive/index.html', destination: 'https://rillion.randyren.org/', permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          // SAMEORIGIN, not DENY: the Puff entrance is a same-origin iframe.
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Content-Security-Policy', value: "frame-ancestors 'self'" },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()',
          },
        ],
      },
      {
        // Names carry a hash (scripts/photo-web.mjs), so a URL never changes content.
        source: '/photo-web/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ];
  },
};

export default nextConfig;
