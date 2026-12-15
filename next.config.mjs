const nextConfig = {
  async redirects() {
    return [
      {
        source: '/terms',
        destination: '/conditions',
        permanent: true,
      },
      {
        source: '/privacy',
        destination: '/confidentialite',
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
    unoptimized: true,
  },
  headers: async () => {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Referrer-Policy',
            value: 'no-referrer',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
