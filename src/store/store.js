import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import tiendaReducer from './tiendaSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    tienda: tiendaReducer,
  },
});