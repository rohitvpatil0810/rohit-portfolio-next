/** @type {import('next').NextConfig} */
const nextConfig = {
  // Required for next-mdx-remote when building with Turbopack (Next 16 default).
  transpilePackages: ["next-mdx-remote"],
};

export default nextConfig;
