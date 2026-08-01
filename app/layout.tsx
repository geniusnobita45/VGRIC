import type { Metadata } from 'next';
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Vipata Gulab Rani Inter College | Neuranga, Ghatampur, Kanpur Nagar',
  description: 'Official website for Vipata Gulab Rani Inter College - Shaping Minds, Building Futures. Quality education from Class 1 to 12th.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable}`}>
      <body className="font-sans bg-[#fbf9f6] text-gray-800 antialiased selection:bg-[#701a23] selection:text-white" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
