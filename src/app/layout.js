import { Cormorant_Garamond, Playfair_Display, DM_Sans } from 'next/font/google';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-dm-sans',
  display: 'swap',
});

export const metadata = {
  title: 'Aarav & Kiara — 18 February 2027 | The Royal Palace, Jaipur',
  description:
    'With the blessings of our families, we joyfully invite you to celebrate the wedding festivities of Aarav & Kiara at The Royal Palace, Jaipur, Rajasthan.',
  openGraph: {
    title: 'Aarav & Kiara — Royal Wedding Invitation',
    description:
      'Join us in Jaipur from 16 to 19 February 2027 for the wedding celebrations of Aarav & Kiara.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${playfair.variable} ${dmSans.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
