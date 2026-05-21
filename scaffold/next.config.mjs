/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // For static export to an object bucket (S3/GCS/R2/CloudFront), uncomment:
  // output: "export",
  // trailingSlash: true,
  // images: { unoptimized: true },
};

export default nextConfig;
