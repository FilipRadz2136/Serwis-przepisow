import RecipeList from "../components/features/recipes/RecipesList";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "../app/store";

const HomePage = () => {
  const navigate = useNavigate();
  const { isAuthenticated, currentUser } = useSelector((state: RootState) => state.auth);

  return (
    <div>
      <div style={{ 
        display: "flex", 
        justifyContent: "space-between", 
        alignItems: "center",
        marginBottom: "20px",
        padding: "20px",
        backgroundColor: "#f8f9fa",
        borderRadius: "8px"
      }}>
        <h1 style={{ margin: 0 }}>Serwis z przepisami</h1>
        <div style={{ display: "flex", gap: "10px" }}>
          {isAuthenticated ? (
            <>
              <span style={{ padding: "10px", alignSelf: "center" }}>
                Witaj, {currentUser?.username}!
              </span>
              <button 
                onClick={() => navigate('/profile')}
                style={{ padding: "10px 20px" }}
              >
                Profil
              </button>
              <button 
                onClick={() => navigate('/add-recipe')}
                style={{ 
                  padding: "10px 20px",
                  backgroundColor: "#28a745",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer"
                }}
              >
                + Dodaj przepis
              </button>
            </>
          ) : (
            <button 
              onClick={() => navigate('/login')}
              style={{ padding: "10px 20px" }}
            >
              Zaloguj się
            </button>
          )}
        </div>
      </div>
      <RecipeList />
    </div>
  );
};

export default HomePage;
