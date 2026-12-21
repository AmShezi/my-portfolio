import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    // Pin the project root. Without this, Turbopack picks the folder of the
    // first lockfile it finds walking up from here — e.g. a stray
    // package-lock.json in C:\Users\<name> — and then fails with
    // "Next.js package not found".
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
