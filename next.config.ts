import type { NextConfig } from "next";

// Force rebuild 1
const nextConfig: NextConfig = {
  // The recognition card and social-image routes read team photographs only from public/programs/
  // (src/lib/competitions/server/recognitionCard.tsx), but file tracing bundled all of public/ into
  // those functions. With the gallery photographs that passed Vercel's 250 MB function limit.
  outputFileTracingExcludes: {
    '/programs/**': ['./public/images/**/*', './public/ongoing/**/*'],
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.evsociety.org',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
