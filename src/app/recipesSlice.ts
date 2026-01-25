import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RecipesState, Recipe, RecipesFilters, SortBy, SortOrder } from '../types';

const initialState: RecipesState = {
  recipes: [],
  filters: {
    category: '',
    difficulty: '',
    allergens: [],
    searchTerm: ''
  },
  sortBy: 'created',
  sortOrder: 'desc'
};

const recipesSlice = createSlice({
  name: 'recipes',
  initialState,
  reducers: {
    setRecipes: (state, action: PayloadAction<Recipe[]>) => {
      state.recipes = action.payload;
    },
    addRecipe: (state, action: PayloadAction<Omit<Recipe, 'id' | 'created' | 'rating' | 'ratingsCount' | 'ratingsSum'>>) => {
      const newRecipe: Recipe = {
        ...action.payload,
        id: Math.max(0, ...state.recipes.map(r => r.id)) + 1,
        created: new Date().toISOString(),
        rating: 0,
        ratingsCount: 0,
        ratingsSum: 0
      };
      state.recipes.push(newRecipe);
    },
    updateRecipe: (state, action: PayloadAction<Partial<Recipe> & { id: number }>) => {
      const index = state.recipes.findIndex(r => r.id === action.payload.id);
      if (index !== -1) {
        state.recipes[index] = {
          ...state.recipes[index],
          ...action.payload,
          id: state.recipes[index].id,
          created: state.recipes[index].created
        };
      }
    },
    deleteRecipe: (state, action: PayloadAction<number>) => {
      state.recipes = state.recipes.filter(r => r.id !== action.payload);
    },
    rateRecipe: (state, action: PayloadAction<{ recipeId: number; rating: number; userId: number; previousRating?: number }>) => {
      const { recipeId, rating, userId, previousRating } = action.payload;
      const recipe = state.recipes.find(r => r.id === recipeId);
      if (recipe) {
        if (previousRating !== undefined) {
          // Użytkownik już ocenił - aktualizujemy ocenę
          recipe.ratingsSum = (recipe.ratingsSum || 0) - previousRating + rating;
          recipe.rating = recipe.ratingsSum / recipe.ratingsCount;
        } else {
          // Nowa ocena
          recipe.ratingsSum = (recipe.ratingsSum || 0) + rating;
          recipe.ratingsCount = (recipe.ratingsCount || 0) + 1;
          recipe.rating = recipe.ratingsSum / recipe.ratingsCount;
        }
      }
    },
    setFilters: (state, action: PayloadAction<Partial<RecipesFilters>>) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    setSortBy: (state, action: PayloadAction<SortBy>) => {
      state.sortBy = action.payload;
    },
    setSortOrder: (state, action: PayloadAction<SortOrder>) => {
      state.sortOrder = action.payload;
    },
    clearFilters: (state) => {
      state.filters = {
        category: '',
        difficulty: '',
        allergens: [],
        searchTerm: ''
      };
    }
  }
});

export const {
  setRecipes,
  addRecipe,
  updateRecipe,
  deleteRecipe,
  rateRecipe,
  setFilters,
  setSortBy,
  setSortOrder,
  clearFilters
} = recipesSlice.actions;

export default recipesSlice.reducer;
