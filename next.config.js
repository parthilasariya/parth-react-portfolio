/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // DigitalOcean serves plain files, so every page is exported as static HTML.
  output: "export",
  images: { unoptimized: true },
};

module.exports = nextConfig;
