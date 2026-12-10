/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.kaispe.com",
        pathname: "/wp-content/**",
      },
    ],
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Hostname only — no scheme or port (see Next.js allowedDevOrigins docs).
  allowedDevOrigins: [
    "breach-tamale-spiritual.ngrok-free.dev",
    "*.ngrok-free.dev",
  ],
  async redirects() {
    return [
      { source: "/contact", destination: "/contact-us", permanent: true },
      { source: "/resources/:path*", destination: "/insights/:path*", permanent: true },
    ];
  },
};

export default nextConfig;
