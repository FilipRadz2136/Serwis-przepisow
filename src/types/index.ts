// User types
export interface User {
  id: number;
  username: string;
  email: string;
  password?: string;
  allergens: string[];
  favorites: number[];
  ratedRecipes?: { [recipeId: number]: number }; // recipeId -> rating (1-5)
}

// Ingredient types
export interface Ingredient {
  id: number;
  name: string;
  unit: string;
  amount: number;
}

// Step types
export interface Step {
  id: number;
  description: string;
}

// Recipe types
export type Difficulty = 'ŁATWY' | 'ŚREDNI' | 'TRUDNY';

export interface Recipe {
  id: number;
  title: string;
  description: string;
  category: string;
  difficulty: Difficulty;
  ingredients: Ingredient[];
  allergens: string[];
  time: number;
  steps: Step[];
  created: string;
  rating: number;
  ratingsCount: number;
  ratingsSum: number;
}

// Auth State
export interface AuthState {
  currentUser: User | null;
  isAuthenticated: boolean;
  users: User[];
}

// Recipes State
export interface RecipesFilters {
  category: string;
  difficulty: string;
  allergens: string[];
  searchTerm: string;
}

export type SortBy = 'created' | 'rating' | 'time' | 'title';
export type SortOrder = 'asc' | 'desc';

export interface RecipesState {
  recipes: Recipe[];
  filters: RecipesFilters;
  sortBy: SortBy;
  sortOrder: SortOrder;
}

// Root State
export interface RootState {
  auth: AuthState;
  recipes: RecipesState;
}
