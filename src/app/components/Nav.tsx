'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  { href: '/products', label: 'Товары' },
  { href: '/admin', label: 'Админ' },
  { href: '/auth', label: 'Вход / Регистрация' },
];

export default function Nav() {
  const path = usePathname();

  return (
    <nav
      style={{
        display: 'flex',
        gap: '16px',
        padding: '12px 16px',
        borderBottom: '1px solid #ccc',
      }}
    >
      {links.map(({ href, label }) => {
        const active = path === href;
        return (
          <Link
            key={href}
            href={href}
            style={{
              fontWeight: active ? 700 : 400,
              textDecoration: 'none',
              borderBottom: active ? '2px solid black' : '2px solid transparent',
              paddingBottom: 4,
            }}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
