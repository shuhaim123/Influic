import type { Metadata } from 'next';
import { Mulish, Instrument_Sans, Spline_Sans_Mono } from 'next/font/google';
import './globals.css';

const mulish = Mulish({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-mulish',
  display: 'swap',
});

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-instrument',
  display: 'swap',
});

const splineSansMono = Spline_Sans_Mono({
  subsets: ['latin'],
  weight: ['500', '600'],
  variable: '--font-spline-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Influic — Turn Creator Expertise Into Thriving Academies',
  description:
    'We partner with top creators to build, launch, and scale studio-grade digital courses and learning ecosystems.',
  openGraph: {
    title: 'Influic — Turn Creator Expertise Into Thriving Academies',
    description:
      'We partner with top creators to build, launch, and scale studio-grade digital courses and learning ecosystems.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Influic — Turn Creator Expertise Into Thriving Academies',
    description:
      'We partner with top creators to build, launch, and scale studio-grade digital courses and learning ecosystems.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${mulish.variable} ${instrumentSans.variable} ${splineSansMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-[#070B14] text-[#F0EFFD] font-sans antialiased selection:bg-[#1146F5] selection:text-white"
      >
        {children}
      </body>
    </html>
  );
}
