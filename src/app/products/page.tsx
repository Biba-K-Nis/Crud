'use client';

import { useEffect, useState } from 'react';

type Product = {
  id: string;
  name: string;
  description: string | null;
  priceCents: number;
  stock: number;
  category?: { name: string };
};

export default function ProductsPage() {
  const [items, setItems] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);

  async function load() {
    try {
      setLoading(true);
      setErr(null);
      const res = await fetch('/api/products', { cache: 'no-store' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setItems(data);
    } catch (e: any) {
      setErr(e.message ?? 'Failed to load');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  return (
    <main className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Страница товаров</h1>

      {loading && <p>Загрузка…</p>}
      {err && <p className="text-red-600">Ошибка: {err}</p>}

      {!loading && !err && items.length === 0 && (
        <p>Пока пусто. Добавь товары через Prisma Studio или POST /api/products.</p>
      )}

      <ul className="space-y-3">
        {items.map(p => (
          <li key={p.id} className="border rounded p-3">
            <div className="font-medium text-lg">{p.name}</div>
            <div className="text-sm opacity-70">
              {(p.priceCents / 100).toFixed(2)} • stock {p.stock}
              {p.category?.name ? ` • ${p.category.name}` : ''}
            </div>
            {p.description && <div className="text-sm mt-1">{p.description}</div>}
          </li>
        ))}
      </ul>
    </main>
  );
}
