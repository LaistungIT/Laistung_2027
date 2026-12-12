import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
  images: {
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      { source: "/pharma", destination: "/industries/pharma-life-sciences", permanent: true },
      { source: "/foods", destination: "/industries/food-beverages", permanent: true },
      { source: "/oil", destination: "/industries/oil-gas", permanent: true },
      { source: "/automotive", destination: "/industries/automotive", permanent: true },
      { source: "/robotics", destination: "/industries/robotics", permanent: true },
      { source: "/material-handling", destination: "/industries/material-handling", permanent: true },
      { source: "/power-energy", destination: "/industries/power-energy", permanent: true },
      { source: "/metals-mining", destination: "/industries/metals-mining", permanent: true },
      { source: "/design-engineering", destination: "/services/design-engineering", permanent: true },
      { source: "/industrial-automation", destination: "/services/industrial-automation", permanent: true },
      { source: "/qualification-validation", destination: "/services/qualification-validation", permanent: true },
      { source: "/digitalization", destination: "/services/digitalization", permanent: true },
      { source: "/engineering", destination: "/services/system-engineering", permanent: true },
      { source: "/training", destination: "/services/training", permanent: true },
      { source: "/news-events", destination: "/news", permanent: true },
      { source: "/ain-dubai", destination: "/news/ain-dubai-project", permanent: true },
      { source: "/muscat", destination: "/news/muscat-airport-fuel-system", permanent: true },
      { source: "/muscat2", destination: "/news/muscat-airport-ground-lighting", permanent: true },
      { source: "/salalah", destination: "/news/salalah-airport-fuel-system", permanent: true },
      { source: "/automation-project", destination: "/news/salalah-airport-freshwater-pumping", permanent: true },
    ];
  },
};

export default nextConfig;
