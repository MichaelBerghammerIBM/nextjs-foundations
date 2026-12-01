import type { Metadata } from 'next';

import './globals.css';

// Absolute base for OG/canonical URLs: production domain on Vercel, localhost otherwise.
const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : `http://localhost:${process.env.PORT ?? 3001}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Vercel Academy Foundation - Blog',
  description: 'VAF Blog',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="container mx-auto px-4 py-8">{children}</body>
    </html>
  );
}
