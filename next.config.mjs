import withPWA from 'next-pwa';

const isDev = process.env.NODE_ENV === 'development';

export default withPWA({
  dest: 'public',
  disable: isDev,
  register: true,
  skipWaiting: true,
  fallbacks: {
    // Provide a fallback when offline
    document: '/offline.html'
  },
  nextConfig: {
    reactStrictMode: true,
    experimental: {
      optimizePackageImports: [
        'lucide-react',
        'swr',
        'zustand'
      ]
    },
    images: {
      remotePatterns: [
        { protocol: 'https', hostname: '**' },
        { protocol: 'http', hostname: '**' }
      ]
    }
  }
});
