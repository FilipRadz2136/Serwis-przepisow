import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AuthState, User } from '../types';

const initialState: AuthState = {
  currentUser: null,
  isAuthenticated: false,
  users: [
    {
      id: 1,
      username: 'testuser',
      email: 'test@example.com',
      password: 'password123',
      allergens: ['Orzechy', 'Laktoza'],
      favorites: [1]
    }
  ]
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action: PayloadAction<{ email: string; password: string }>) => {
      const { email, password } = action.payload;
      const user = state.users.find(
        u => u.email === email && u.password === password
      );
      if (user) {
        const { password: _, ...userWithoutPassword } = user;
        state.currentUser = userWithoutPassword;
        state.isAuthenticated = true;
      }
    },
    register: (state, action: PayloadAction<Omit<User, 'id' | 'favorites'>>) => {
      const newUser: User = {
        id: state.users.length + 1,
        ...action.payload,
        allergens: action.payload.allergens || [],
        favorites: []
      };
      state.users.push(newUser);
      const { password: _, ...userWithoutPassword } = newUser;
      state.currentUser = userWithoutPassword;
      state.isAuthenticated = true;
    },
    logout: (state) => {
      state.currentUser = null;
      state.isAuthenticated = false;
    },
    updateUserAllergens: (state, action: PayloadAction<string[]>) => {
      if (state.currentUser) {
        state.currentUser.allergens = action.payload;
        const userIndex = state.users.findIndex(u => u.id === state.currentUser!.id);
        if (userIndex !== -1) {
          state.users[userIndex].allergens = action.payload;
        }
      }
    },
    toggleFavorite: (state, action: PayloadAction<number>) => {
      if (state.currentUser) {
        const recipeId = action.payload;
        const favorites = state.currentUser.favorites || [];
        const index = favorites.indexOf(recipeId);
        
        if (index > -1) {
          state.currentUser.favorites = favorites.filter(id => id !== recipeId);
        } else {
          state.currentUser.favorites = [...favorites, recipeId];
        }
        
        const userIndex = state.users.findIndex(u => u.id === state.currentUser!.id);
        if (userIndex !== -1) {
          state.users[userIndex].favorites = state.currentUser.favorites;
        }
      }
    }
  }
});

export const { login, register, logout, updateUserAllergens, toggleFavorite } = authSlice.actions;
export default authSlice.reducer;
