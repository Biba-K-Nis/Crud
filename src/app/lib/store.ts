import { configureStore } from '@reduxjs/toolkit';
import auth from './features/authSlice';

export const makeStore = () =>
  configureStore({
    reducer: { auth },
    devTools: true,
  });

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
