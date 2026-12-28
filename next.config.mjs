import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const nextConfig = {
  async redirects() {
    return [
      {
        source: '/conditions',
        destination: '/terms',
        permanent: true,
      },
      {
        source: '/confidentialite',
        destination: '/privacy',
        permanent: true,
      },
      {
        source: '/en/conditions',
        destination: '/en/terms',
        permanent: true,
      },
      {
        source: '/en/confidentialite',
        destination: '/en/privacy',
        permanent: true,
      },
      {
        source: '/de/conditions',
        destination: '/de/terms',
        permanent: true,
      },
      {
        source: '/de/confidentialite',
        destination: '/de/privacy',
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

export default withNextIntl(nextConfig);
