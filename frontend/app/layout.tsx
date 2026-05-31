import type { Metadata } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { Providers } from './providers/Providers';
import { Header } from '@/components/Header';
import { CartDrawer } from '@/components/CartDrawer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'E-Commerce | Loja online',
  description: 'Compre produtos com carrinho integrado e checkout rápido.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}): React.ReactNode {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${jakarta.variable}`} suppressHydrationWarning>
  <body className="font-sans" suppressHydrationWarning>
        <Providers>
          <div className="flex min-h-screen flex-col">
            <Header />

            <div className="flex flex-1">
              <main className="flex-1 pb-24 lg:pb-0 lg:pr-[22rem]">
                <div className="container mx-auto px-4 py-8 lg:py-10">{children}</div>
              </main>
              <CartDrawer />
            </div>

            <footer className="border-t border-slate-200 bg-white py-8 lg:mr-[22rem]">
              <div className="container mx-auto px-4 text-center text-sm text-slate-500">
                <p>&copy; {new Date().getFullYear()} E-Commerce. Todos os direitos reservados.</p>
              </div>
            </footer>
          </div>
        </Providers>
      </body>
    </html>
  );
}
