import { useEffect, useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setRecipes } from "../../../app/recipesSlice";
import { mockRecipes } from "../../../services/mockRecipes";
import RecipeCard from "../../ui/RecipeCard";
import RecipeFilters from "./RecipeFilters";
import { RootState, AppDispatch } from "../../../app/store";

const RecipeList = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { recipes, filters, sortBy, sortOrder } = useSelector((state: RootState) => state.recipes);

  useEffect(() => {
    if (recipes.length === 0) {
      dispatch(setRecipes(mockRecipes));
    }
  }, [dispatch, recipes.length]);

  const filteredAndSortedRecipes = useMemo(() => {
    let filtered = [...recipes];

    if (filters.searchTerm) {
      filtered = filtered.filter(recipe =>
        recipe.title.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
        recipe.description?.toLowerCase().includes(filters.searchTerm.toLowerCase())
      );
    }

    if (filters.category) {
      filtered = filtered.filter(recipe => recipe.category === filters.category);
    }

    if (filters.difficulty) {
      filtered = filtered.filter(recipe => recipe.difficulty === filters.difficulty);
    }

    if (filters.allergens.length > 0) {
      filtered = filtered.filter(recipe => {
        if (!recipe.allergens) return true;
        return !recipe.allergens.some(allergen => filters.allergens.includes(allergen));
      });
    }

    filtered.sort((a, b) => {
      let aVal, bVal;

      switch (sortBy) {
        case 'rating':
          aVal = a.rating || 0;
          bVal = b.rating || 0;
          break;
        case 'time':
          aVal = a.time || 0;
          bVal = b.time || 0;
          break;
        case 'title':
          aVal = a.title.toLowerCase();
          bVal = b.title.toLowerCase();
          break;
        case 'created':
        default:
          aVal = new Date(a.created || 0);
          bVal = new Date(b.created || 0);
      }

      if (aVal < bVal) return sortOrder === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    return filtered;
  }, [recipes, filters, sortBy, sortOrder]);

  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ width: "100%" }}>
        <RecipeFilters />
      </div>
      <div style={{ marginTop: '20px', width: "100%" }}>
        {filteredAndSortedRecipes.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#7f8c8d', padding: '40px', fontSize: '18px' }}>
            Nie znaleziono przepisów spełniających wybrane kryteria.
          </p>
        ) : (
          <>
            <p style={{ marginBottom: '15px', color: '#34495e', textAlign: 'center', fontSize: '16px', fontWeight: '500' }}>
              Znaleziono: {filteredAndSortedRecipes.length} przepisów
            </p>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "15px" }}>
              {filteredAndSortedRecipes.map(recipe => (
                <RecipeCard key={recipe.id} recipe={recipe} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default RecipeList;
