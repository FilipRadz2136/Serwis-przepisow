import RecipeList from "../components/features/recipes/RecipesList";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "../app/store";

const HomePage = () => {
  const navigate = useNavigate();
  const { isAuthenticated, currentUser } = useSelector((state: RootState) => state.auth);

  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ width: "100%" }}>
        <RecipeList />
      </div>
    </div>
  );
};

export default HomePage;
