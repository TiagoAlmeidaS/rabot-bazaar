/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverComponentsExternalPackages: [],
  },
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "9000",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "*.amazonaws.com",
        pathname: "/**",
      },
      // Add your production S3/CDN domain here
    ],
  },
  async rewrites() {
    return [
      // Proxy API requests to Medusa backend in development
      {
        source: "/api/:path*",
        destination: `${process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL}/:path*`,
      },
    ]
  },
}

module.exports = nextConfig
