import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space',
});

export const metadata: Metadata = {
  title: {
    default: 'CineScope | Discover Movies & TV Shows',
    template: '%s | CineScope',
  },
  description: 'The ultimate destination for movie lovers. Explore, rate, and discover the best in cinema and television.',
  openGraph: {
    title: 'CineScope | Discover Movies & TV Shows',
    description: 'The ultimate destination for movie lovers. Explore, rate, and discover the best in cinema and television.',
    url: 'https://cinescope.example.com',
    siteName: 'CineScope',
    images: [
      {
        url: 'https://picsum.photos/1200/630',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CineScope | Discover Movies & TV Shows',
    description: 'The ultimate destination for movie lovers. Explore, rate, and discover the best in cinema and television.',
    images: ['https://picsum.photos/1200/630'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} scroll-smooth`}>
      <body className="bg-neutral-950 text-neutral-50 antialiased selection:bg-indigo-500/30" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
