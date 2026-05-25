import type { Metadata } from 'next';
import './globals.css';
import { TranslationProvider } from '@/components/TranslationContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: { default: 'آسه پانل | تولید ساندویچ پانل', template: '%s | آسه پانل' },
  description: 'تولیدکننده تخصصی ساندویچ پانل سقفی، دیواری، سردخانه‌ای و کلین‌روم با بیش از ۲۰ سال تجربه',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <TranslationProvider>
          <Navbar />
          {children}
          <Footer />
        </TranslationProvider>
      </body>
    </html>
  );
}

