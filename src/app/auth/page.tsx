'use client';

import ReduxProvider from '../components/ReduxProvider';
import { login, logout } from '../lib/features/authSlice';
import { useAppDispatch, useAppSelector } from '../lib/hooks';

function AuthScreen() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((s) => s.auth.user);
  const isAuth = useAppSelector((s) => s.auth.isAuthenticated);

  return (
    <main style={{ padding: 16 }}>
      <h1>Вход / Регистрация</h1>

      <div style={{ display: 'flex', gap: 12, margin: '12px 0' }}>
        <button
          onClick={() =>
            dispatch(
              login({ id: '1', email: 'admin@example.com', role: 'admin' })
            )
          }
        >
          Войти как admin
        </button>

        <button
          onClick={() =>
            dispatch(
              login({ id: '2', email: 'user@example.com', role: 'user' })
            )
          }
        >
          Войти как user
        </button>

        <button onClick={() => dispatch(logout())}>Выйти</button>
      </div>

      <pre
        style={{
          background: '#f6f6f6',
          padding: 12,
          borderRadius: 6,
          overflowX: 'auto',
        }}
      >
{JSON.stringify({ isAuthenticated: isAuth, user }, null, 2)}
      </pre>
    </main>
  );
}

export default function AuthPage() {
  return (
    <ReduxProvider>
      <AuthScreen />
    </ReduxProvider>
  );
}
