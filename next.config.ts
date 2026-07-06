/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.emilieaubry.com',
      },
    ],
  },
};

export default nextConfig;
