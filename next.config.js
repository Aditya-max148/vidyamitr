/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        port: '',
        pathname: '/**'
      },
      {
        protocol: 'https',
        hostname: 'img.clerk.com',
        // The pathname can be left out if not needed, or use a wildcard
        // pathname: '/**', 
      },
    ],
  },
};

module.exports = nextConfig;