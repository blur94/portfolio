/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  turbopack: {
    root: __dirname,
  },
  images: {
    qualities: [75, 90],
  },
  async redirects() {
    return [
      // Paystat was renamed to Workstat; keep old case-study links working.
      { source: '/works/paystat', destination: '/works/workstat', permanent: true },
    ]
  },
}

module.exports = nextConfig
