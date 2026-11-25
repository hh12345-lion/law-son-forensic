import type { NextConfig } from "next";

import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  // Render <title>, meta description and canonical inside <head> for every visitor and crawler.
  // Next 15.2+ otherwise "streams" metadata into <body> for user agents it does not recognise,
  // which audit tools (and search engines) report as missing titles, descriptions and canonicals.
  htmlLimitedBots: /.*/,
  outputFileTracingRoot: path.join(__dirname),
  // Blog posts are read from disk at request time, so ship the markdown with the server bundle.
  outputFileTracingIncludes: {
    "/blog": ["./content/blog/**/*"],
    "/blog/[slug]": ["./content/blog/**/*"],
    "/sitemap.xml": ["./content/blog/**/*"],
  },
  images: {
    // Largest generated width is 1920px (the default goes to 3840px, which produced 300–700 KB photos).
    deviceSizes: [640, 750, 828, 1080, 1200, 1600, 1920],
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      {
        source: "/expert-witness",
        destination: "/services/expert-witness",
        permanent: true,
      },
      {
        source: "/investigations",
        destination: "/services/fraud-investigation",
        permanent: true,
      },
      { source: "/fees", destination: "/contact", permanent: true },
    ];
  },
};

export default nextConfig;
