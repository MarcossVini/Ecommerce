'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCart } from '@/context/useCartContext';

const navLinks = [
  { href: '/', label: 'Início' },
  { href: '/products', label: 'Produtos' },
  { href: '/cart', label: 'Carrinho' },
];

export function Header(): React.ReactNode {
  const pathname = usePathname();
  const { cart } = useCart();

  const itemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-brand-950/95 text-white backdrop-blur-md">
      <nav className="container mx-auto flex items-center justify-between gap-4 px-4 py-4">
        <Link href="/" className="group flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500 text-lg font-bold shadow-lg shadow-brand-500/30 transition group-hover:scale-105">
            E
          </span>
          <div>
            <p className="font-display text-lg font-bold leading-tight tracking-tight">
              E-Commerce
            </p>
            <p className="text-xs text-brand-200">Compre com praticidade</p>
          </div>
        </Link>

        <ul className="hidden items-center gap-1 sm:flex">
          {navLinks.map((link) => {
            const isActive =
              link.href === '/'
                ? pathname === '/'
                : pathname.startsWith(link.href);

            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                    isActive
                      ? 'bg-white/15 text-white'
                      : 'text-brand-100 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <Link
          href="/cart"
          className="relative flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2 text-sm font-medium transition hover:bg-white/15"
          aria-label={`Carrinho com ${itemCount} itens`}
        >
          <CartIcon />
          <span className="hidden sm:inline">Carrinho</span>
          {itemCount > 0 && (
            <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-400 px-1 text-xs font-bold text-white">
              {itemCount > 99 ? '99+' : itemCount}
            </span>
          )}
        </Link>
      </nav>

      <div className="flex gap-1 overflow-x-auto border-t border-white/10 px-4 py-2 sm:hidden">
        {navLinks.map((link) => {
          const isActive =
            link.href === '/'
              ? pathname === '/'
              : pathname.startsWith(link.href);

          return (
            <Link
              key={link.href}
              href={link.href}
              className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium ${
                isActive ? 'bg-white/15 text-white' : 'text-brand-200'
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </div>
    </header>
  );
}

function CartIcon(): React.ReactNode {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden
    >
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  );
}
