/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config) => {
    config.externals = [...(config.externals || []), 'fs'];
    return config;
  },
}

module.exports = nextConfig
