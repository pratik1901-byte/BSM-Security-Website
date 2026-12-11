import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,

  /**
   * Static build. `next build` writes a plain folder of HTML, CSS, JS and
   * images to /out — no Node server, no API routes, nothing to keep running.
   * Upload that folder to any web host, or serve it locally with
   * `npx serve out`.
   */
  output: "export",

  /**
   * sharp is used by lib/og.tsx to square the portraits on the About share
   * card. It is a native module: bundling it into the build output breaks
   * it, so it is required at run time from node_modules instead. Harmless
   * locally, where the bundler resolves it either way; it is the hosted
   * build that minds.
   */
  serverExternalPackages: ["sharp"],

  /** Every page becomes its own folder with an index.html inside. */
  trailingSlash: true,

  /**
   * Development only, and ignored by `next build`.
   *
   * `next dev` serves its hot-reload client and chunks from /_next, and
   * refuses to serve them to a request whose Host is not localhost. Opening
   * the dev server from a phone on the same network therefore gets the HTML
   * but none of the scripts — and because the entrance animations hold
   * every section at opacity 0 until GSAP reveals them, the page arrives
   * with its headings and cards blank. Naming the machine's LAN address
   * here lets a phone or tablet load the dev build properly.
   */
  allowedDevOrigins: ["192.168.1.38", "192.168.1.36"],

  images: {
    /**
     * Image optimisation is a server feature, so a static build serves the
     * files in /public as they are. Keep source images sensibly sized.
     */
    unoptimized: true,
  },
};

export default nextConfig;
