import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Advanced E-Commerce',
    template: '%s | Shop'
  },
  description: 'Lightning-fast storefront with AI recommendations and real-time tracking',
  manifest: '/manifest.webmanifest',
  themeColor: '#111827',
  icons: { icon: '/icon.svg' },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
    viewportFit: 'cover'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-screen bg-white text-gray-900 antialiased">
        {children}
      </body>
    </html>
  );
}
