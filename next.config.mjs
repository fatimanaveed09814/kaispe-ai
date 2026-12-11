/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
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
};

export default nextConfig;
