import { configureStore } from '@reduxjs/toolkit';
import recipesReducer from './recipesSlice';
import authReducer from './authSlice';

export const store = configureStore({
  reducer: {
    recipes: recipesReducer,
    auth: authReducer
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
