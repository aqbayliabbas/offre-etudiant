import React from 'react';
import type { Metadata, Viewport } from 'next';
import { Inter, Poppins } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#FAFAF8',
};

export const metadata: Metadata = {
  title: 'MinderUBI, Développement & Rédaction',
  description:
    'MinderUBI accompagne les étudiants en Licence et Master : développement Web & Mobile, rédaction académique et préparation à la soutenance.',
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    shortcut: '/icon.svg',
    apple: '/icon.svg',
  },
  openGraph: {
    title: 'MinderUBI — Projets PFE Sélectionnés',
    description:
      'MinderUBI accompagne les étudiants en Licence et Master : développement Web & Mobile et rédaction académique.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${inter.variable} ${poppins.variable}`}>
      <body className="font-sans antialiased bg-[#FAFAF8] text-[#111113] selection:bg-[#7A1C33]/15 selection:text-[#111113]">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
