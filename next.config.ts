import type { NextConfig } from "next";

function r2Hostname() {
  const publicUrl = process.env.R2_PUBLIC_URL || process.env.NEXT_PUBLIC_R2_PUBLIC_URL || "";
  try {
    if (!publicUrl) return null;
    return new URL(publicUrl).hostname;
  } catch {
    return null;
  }
}

const remotePatterns: NonNullable<NextConfig["images"]>["remotePatterns"] = [];
const host = r2Hostname();
if (host) {
  remotePatterns.push({
    protocol: "https",
    hostname: host,
    pathname: "/**",
  });
}

const nextConfig: NextConfig = {
  eslint: {
    // Skip ESLint during production builds (Vercel)
    ignoreDuringBuilds: true,
  },
  typescript: {
    // Optionally skip type errors during production builds
    ignoreBuildErrors: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns,
  },
  experimental: {
    optimizePackageImports: ["country-state-city", "@aws-sdk/client-s3"],
  },
};

export default nextConfig;
