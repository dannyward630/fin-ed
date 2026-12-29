import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { APP_CONFIG_DEFAULTS } from '@/app-config';
import '@/styles/globals.css';

const manrope = localFont({
  src: '../fonts/Manrope-wght.ttf',
  variable: '--font-manrope',
  weight: '600 700',
  display: 'swap',
});

const sourceSans = localFont({
  src: '../fonts/SourceSans3-wght.ttf',
  variable: '--font-source-sans-3',
  weight: '400 600',
  display: 'swap',
});

const ibmPlexMono = localFont({
  src: [
    { path: '../fonts/IBMPlexMono-Regular.ttf', weight: '400', style: 'normal' },
    { path: '../fonts/IBMPlexMono-Medium.ttf', weight: '500', style: 'normal' },
  ],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
  adjustFontFallback: false,
  fallback: ['monospace'],
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: APP_CONFIG_DEFAULTS.pageTitle,
  description: APP_CONFIG_DEFAULTS.pageDescription,
  openGraph: {
    title: APP_CONFIG_DEFAULTS.pageTitle,
    description: APP_CONFIG_DEFAULTS.pageDescription,
    type: 'website',
    locale: 'en_IN',
  },
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="en-IN"
      className={`${manrope.variable} ${sourceSans.variable} ${ibmPlexMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
