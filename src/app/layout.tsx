
import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';

import '../styles/globals.css';

import { ThemeProvider } from '../lib/ThemeContext';

/* =========================================
   GOOGLE FONT
========================================= */
const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-jakarta',
});

/* =========================================
   SEO METADATA
========================================= */
export const metadata: Metadata = {
  title:
    'Shree Dental Care - Best Dentist in Dharashiv | Dental Clinic',

  description:
    'Shree Dental Care – Expert dental treatments in Dharashiv, Maharashtra. Root canal, implants, braces, teeth whitening & more. Affordable, painless, modern care. Book appointment today!',

  keywords: [
    'best dentist in Dharashiv',
    'dental clinic Dharashiv',
    'root canal treatment Dharashiv',
    'dental implants Dharashiv',
    'teeth whitening Dharashiv',
    'braces Dharashiv',
    'dental clinic near me',
    'Shree Dental Care',
    'दंत क्लिनिक उस्मानाबाद',
  ],

  authors: [{ name: 'Shree Dental Care' }],

  openGraph: {
    title:
      'Shree Dental Care - Best Dentist in Dharashiv',

    description:
      'Expert dental care with modern technology. Affordable, painless treatments for your whole family in Dharashiv, Maharashtra.',

    url:
      process.env.NEXT_PUBLIC_SITE_URL ||
      'https://shreedentaldharashiv.com',

    siteName: 'Shree Dental Care',

    locale: 'en_IN',

    type: 'website',
  },

  robots: {
    index: true,
    follow: true,
  },
};

/* =========================================
   VIEWPORT
========================================= */
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0D9488',
};

/* =========================================
   ROOT LAYOUT
========================================= */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
    >
      <body
        className={jakarta.className}
        suppressHydrationWarning
      >
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

