//@ts-check

/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: '/cv.pdf',
        destination: '/Dmytro_Prysukha_Full_Stack_Developer.pdf',
      },
    ];
  },
};

module.exports = nextConfig;
