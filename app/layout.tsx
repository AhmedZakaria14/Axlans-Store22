import type {Metadata} from 'next';
import { Inter, Cormorant_Garamond } from 'next/font/google';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import CookieBanner from '@/components/CookieBanner';
import { MessageCircle } from 'lucide-react';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', weight: ['300', '400', '600'] });
const cormorant = Cormorant_Garamond({ subsets: ['latin'], variable: '--font-serif', weight: ['300', '400', '600'], style: ['normal', 'italic'] });

export const metadata: Metadata = {
  title: 'Axlans Store | Premium Luxury Footwear',
  description: 'Shop premium luxury footwear from top brands including Gucci, Prada, Louis Vuitton, and more. Authentic luxury shoes in Fayoum, Egypt.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable}`}>
      <body className="antialiased min-h-screen flex flex-col" suppressHydrationWarning>
        <Header />
        <main className="flex-1 flex flex-col pt-[116px]">
          {children}
        </main>
        <Footer />
        
        {/* WhatsApp Floating Button Placeholder */}
        <div className="fixed bottom-6 right-6 w-14 h-14 bg-[#25D366] rounded-full shadow-lg flex items-center justify-center cursor-pointer hover:bg-[#20ba59] transition-colors z-50 animate-bounce hover:animate-none">
          <MessageCircle className="text-white w-7 h-7" />
        </div>
        <CookieBanner />
      </body>
    </html>
  );
}
