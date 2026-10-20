import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Fewer widths = fewer optimized variants generated and cached on Vercel.
    deviceSizes: [640, 828, 1080, 1440, 1920],
    imageSizes: [64, 128, 256, 384],
    formats: ["image/webp"],
    // Source images never change at the same URL, so keep optimized copies for 31 days.
    minimumCacheTTL: 2678400,
    // Blog featured images come from the WordPress media library.
    remotePatterns: [
      { protocol: "https", hostname: "naturalinstincthealing.com", pathname: "/wp-content/uploads/**" },
      { protocol: "https", hostname: "www.naturalinstincthealing.com", pathname: "/wp-content/uploads/**" },
    ],
  },
  // Legacy WordPress URLs that no longer have their own page.
  async redirects() {
    return [
      { source: "/about-us/meet-the-team-2", destination: "/about-us#meet-the-team", permanent: true },
      { source: "/teachers", destination: "/about-us#meet-the-team", permanent: true },
      { source: "/programs", destination: "/retreats", permanent: true },
      // Old WooCommerce shop URLs now live in the built-in store.
      { source: "/shop", destination: "/store", permanent: true },
      { source: "/cart", destination: "/store/cart", permanent: true },
      { source: "/checkout", destination: "/store/cart", permanent: true },
      { source: "/product/:slug", destination: "/store/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
