import type { NextConfig } from "next";

const isGitHubPages = process.env.PAGES_EXPORT === "1";

const config: NextConfig = {
  trailingSlash: isGitHubPages,
  output: isGitHubPages ? "export" : undefined,
  // GitHub Pages exports only the page. Vercel also serves the IP locale route.
  pageExtensions: isGitHubPages ? ["tsx", "ts"] : ["tsx", "ts", "vercel.ts"],
  images: { unoptimized: true },
  env: {
    NEXT_PUBLIC_LOCALE_ENDPOINT: isGitHubPages
      ? "https://farhodghiyosov.vercel.app/api/locale"
      : "/api/locale",
  },
};

export default config;
