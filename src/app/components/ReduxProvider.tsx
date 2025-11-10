'use client';

import * as React from 'react';
import { Provider } from 'react-redux';
import { makeStore } from '../lib/store';

export default function ReduxProvider({ children }: { children: React.ReactNode }) {
  const store = React.useMemo(() => makeStore(), []);
  return <Provider store={store}>{children}</Provider>;
}
