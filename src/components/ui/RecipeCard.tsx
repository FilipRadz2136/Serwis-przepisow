import { MouseEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { toggleFavorite } from "../../app/authSlice";
import { Recipe } from "../../types";
import { RootState, AppDispatch } from "../../app/store";

interface RecipeCardProps {
  recipe: Recipe;
}

const RecipeCard = ({ recipe }: RecipeCardProps) => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const { currentUser, isAuthenticated } = useSelector((state: RootState) => state.auth);
  const isFavorite = currentUser?.favorites?.includes(recipe.id);

  const handleToggleFavorite = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (!isAuthenticated) {
      alert('Musisz być zalogowany, aby dodać do ulubionych');
      return;
    }
    dispatch(toggleFavorite(recipe.id));
  };

  const hasUserAllergens = () => {
    if (!currentUser?.allergens || currentUser.allergens.length === 0) return false;
    return recipe.allergens?.some(allergen => currentUser.allergens.includes(allergen));
  };

  return (
    <div 
      onClick={() => navigate(`/recipe/${recipe.id}`)}
      style={{ 
        border: "1px solid #ccc", 
        margin: "10px", 
        padding: "15px",
        borderRadius: "8px",
        cursor: "pointer",
        transition: "box-shadow 0.2s",
        position: "relative",
        backgroundColor: hasUserAllergens() ? "#fff3cd" : "white"
      }}
      onMouseEnter={(e) => e.currentTarget.style.boxShadow = "0 4px 8px rgba(0,0,0,0.1)"}
      onMouseLeave={(e) => e.currentTarget.style.boxShadow = "none"}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
        <h3 style={{ margin: "0 0 10px 0" }}>{recipe.title}</h3>
        <button
          onClick={handleToggleFavorite}
          style={{
            background: "none",
            border: "none",
            fontSize: "20px",
            cursor: "pointer",
            color: isFavorite ? "#ffc107" : "#ccc"
          }}
          title={isFavorite ? "Usuń z ulubionych" : "Dodaj do ulubionych"}
        >
          {isFavorite ? "★" : "☆"}
        </button>
      </div>
      
      <p style={{ margin: "5px 0", color: "#666" }}>{recipe.description}</p>
      
      <div style={{ display: "flex", gap: "15px", flexWrap: "wrap", margin: "10px 0" }}>
        <span><strong>Kategoria:</strong> {recipe.category}</span>
        <span><strong>Trudność:</strong> {recipe.difficulty}</span>
        <span><strong>Czas:</strong> {recipe.time} min</span>
        <span><strong>Ocena:</strong> {recipe.rating?.toFixed(1) || "Brak"} ⭐</span>
      </div>

      {recipe.allergens && recipe.allergens.length > 0 && (
        <div style={{ 
          marginTop: "10px", 
          padding: "8px",
          backgroundColor: hasUserAllergens() ? "#dc3545" : "#e9ecef",
          color: hasUserAllergens() ? "white" : "black",
          borderRadius: "4px",
          fontSize: "14px"
        }}>
          <strong>{hasUserAllergens() ? "⚠️ Zawiera Twoje alergeny:" : "Alergeny:"}</strong> {recipe.allergens.join(", ")}
        </div>
      )}
    </div>
  );
};

export default RecipeCard;
