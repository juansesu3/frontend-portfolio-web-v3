// src/store/store.ts
import { configureStore } from '@reduxjs/toolkit';
import chatReducer from '@/store/chatSlice';

export const store = configureStore({
  reducer: {
    chat: chatReducer,
  },
});

// Tipos inferidos
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
