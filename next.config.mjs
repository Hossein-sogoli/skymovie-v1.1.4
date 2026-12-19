/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */

  transpilePackages: ['next-auth'],

  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**" },
    ],
  },

  allowedDevOrigins: ["192.168.1.4"],

  turbopack: {
    root: "./",
  },

  reactCompiler: true,
  reactStrictMode: true,
};

export default nextConfig;
