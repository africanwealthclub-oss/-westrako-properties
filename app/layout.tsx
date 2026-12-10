import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Westrako Properties | Land for Sale in Ghana — Shai Hills, Dawhenya, Tsopoli, Afienya, Oyibi, Tema',
  description:
    'Westrako Properties Limited — registered land for sale in Shai Hills, Dawhenya, Tsopoli, Afienya, Oyibi and Tema Community 25. Flexible 50% allocation plan, 6-month installments, car-swap offer and free site viewing.',
  openGraph: {
    title: 'Westrako Properties | Land for Sale in Ghana',
    description: 'Registered land, flexible payment plans and free site viewing across Greater Accra.',
    type: 'website',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
