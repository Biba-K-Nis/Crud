'use client';

import ReduxProvider from '../components/ReduxProvider';
import { useAppSelector } from '../lib/hooks';

function AdminScreen() {
  const role = useAppSelector((s) => s.auth.user?.role ?? null);

  if (role !== 'admin') {
    return (
      <main style={{ padding: 16 }}>
        <h1>Доступ запрещён</h1>
        <p>Нужны права администратора. <a href="/auth">Войти</a></p>
      </main>
    );
  }

  return (
    <main style={{ padding: 16 }}>
      <h1>Админ-панель</h1>
      <p>Здесь позже будет CRUD товаров/категорий и заказы.</p>
    </main>
  );
}

export default function AdminPage() {
  return (
    <ReduxProvider>
      <AdminScreen />
    </ReduxProvider>
  );
}
