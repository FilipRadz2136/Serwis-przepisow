import { MouseEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { toggleFavorite } from "../../app/authSlice";
import { Recipe } from "../../types";
import { RootState, AppDispatch } from "../../app/store";
import StarRating from "./StarRating";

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
        width: "100%",
        maxWidth: "800px",
        border: "1px solid #bdc3c7", 
        padding: "20px",
        borderRadius: "8px",
        cursor: "pointer",
        transition: "all 0.2s",
        position: "relative",
        backgroundColor: hasUserAllergens() ? "#fff9e6" : "#ffffff",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.15)";
        e.currentTarget.style.transform = "translateY(-2px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "0 2px 4px rgba(0,0,0,0.1)";
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
        <h3 style={{ margin: "0 0 10px 0", color: "#2c3e50" }}>{recipe.title}</h3>
        <button
          onClick={handleToggleFavorite}
          style={{
            background: "none",
            border: "none",
            fontSize: "24px",
            cursor: "pointer",
            color: isFavorite ? "#f39c12" : "#bdc3c7",
            padding: "5px"
          }}
          title={isFavorite ? "Usuń z ulubionych" : "Dodaj do ulubionych"}
        >
          {isFavorite ? "★" : "☆"}
        </button>
      </div>
      
      <p style={{ margin: "5px 0", color: "#7f8c8d", fontSize: "15px" }}>{recipe.description}</p>
      
      <div style={{ display: "flex", gap: "15px", flexWrap: "wrap", margin: "15px 0", color: "#34495e", alignItems: "center" }}>
        <span><strong>Kategoria:</strong> {recipe.category}</span>
        <span><strong>Trudność:</strong> {recipe.difficulty}</span>
        <span><strong>Czas:</strong> {recipe.time} min</span>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <strong>Ocena:</strong> 
          <StarRating 
            rating={Math.round(recipe.rating || 0)} 
            disabled={true}
            size="small"
          />
          <span>({recipe.rating?.toFixed(1) || "Brak"})</span>
        </div>
      </div>

      {recipe.allergens && recipe.allergens.length > 0 && (
        <div style={{ 
          marginTop: "10px", 
          padding: "10px",
          backgroundColor: hasUserAllergens() ? "#e74c3c" : "#ecf0f1",
          color: hasUserAllergens() ? "white" : "#2c3e50",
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