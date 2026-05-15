import type { NextConfig } from "next";

/** GitHub Actions Pages build (static export to ./out). */
const isGithubPages = process.env.GITHUB_ACTIONS === "true";

const nextConfig: NextConfig = {
  ...(isGithubPages
    ? {
        output: "export",
        images: { unoptimized: true },
      }
    : {
        async redirects() {
          return [{ source: "/approach", destination: "/about", permanent: true }];
        },
      }),
};

export default nextConfig;
