import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Today's site uses addresses that end in a slash, like /boreallis/ and
  // /nicolas-zapater-lamadrid/. Keeping the slash means old bookmarks still work.
  trailingSlash: true,
};

export default nextConfig;
