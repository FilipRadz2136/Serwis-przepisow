import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';
import { deleteRecipe, rateRecipe } from '../../../app/recipesSlice';
import { toggleFavorite, setRecipeRating } from '../../../app/authSlice';
import { RootState, AppDispatch } from '../../../app/store';
import StarRating from '../../ui/StarRating';

const RecipeDetails = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const recipe = useSelector((state: RootState) => 
    state.recipes.recipes.find(r => r.id === parseInt(id!))
  );
  const { currentUser, isAuthenticated } = useSelector((state: RootState) => state.auth);
  const [userRating, setUserRating] = useState<number>(0);

  useEffect(() => {
    if (currentUser && recipe && currentUser.ratedRecipes) {
      const rating = currentUser.ratedRecipes[recipe.id];
      if (rating) {
        setUserRating(rating);
      }
    }
  }, [currentUser, recipe]);

  if (!recipe) {
    return (
      <div style={{ 
        padding: '40px', 
        textAlign: 'center', 
        color: '#7f8c8d',
        fontSize: '18px'
      }}>
        Przepis nie został znaleziony
      </div>
    );
  }

  const isFavorite = currentUser?.favorites?.includes(recipe.id);

  const handleRating = (rating: number) => {
    if (!isAuthenticated || !currentUser) {
      alert('Musisz być zalogowany, aby ocenić przepis');
      return;
    }

    const previousRating = currentUser.ratedRecipes?.[recipe.id];
    const isUpdate = previousRating !== undefined;

    setUserRating(rating);
    
    // Zapisz ocenę użytkownika
    dispatch(setRecipeRating({ recipeId: recipe.id, rating }));
    
    // Zaktualizuj ocenę przepisu
    dispatch(rateRecipe({ 
      recipeId: recipe.id, 
      rating, 
      userId: currentUser.id,
      previousRating 
    }));

    if (isUpdate) {
      alert(`Twoja ocena została zaktualizowana na ${rating} gwiazdek`);
    }
  };

  const handleToggleFavorite = () => {
    if (!isAuthenticated) {
      alert('Musisz być zalogowany, aby dodać do ulubionych');
      return;
    }
    dispatch(toggleFavorite(recipe.id));
  };

  const handleDelete = () => {
    if (window.confirm('Czy na pewno chcesz usunąć ten przepis?')) {
      dispatch(deleteRecipe(recipe.id));
      navigate('/');
    }
  };

  const handleEdit = () => {
    navigate(`/recipe/${recipe.id}/edit`);
  };

  return (
    <div style={{ 
      maxWidth: '900px', 
      margin: '20px auto', 
      padding: '30px',
      backgroundColor: '#ffffff',
      borderRadius: '8px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      width: '100%'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '20px', flexWrap: 'wrap', gap: '15px' }}>
        <div style={{ flex: 1 }}>
          <h1 style={{ color: '#2c3e50', marginTop: 0 }}>{recipe.title}</h1>
          <p style={{ color: '#7f8c8d', fontSize: '18px' }}>{recipe.description}</p>
        </div>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button 
            onClick={handleToggleFavorite}
            style={{ 
              padding: '10px 16px',
              backgroundColor: isFavorite ? '#f39c12' : '#ecf0f1',
              color: isFavorite ? 'white' : '#2c3e50',
              border: 'none',
              cursor: 'pointer',
              borderRadius: '4px',
              fontWeight: '500'
            }}
          >
            {isFavorite ? '★ Ulubione' : '☆ Dodaj do ulubionych'}
          </button>
          {isAuthenticated && (
            <>
              <button 
                onClick={handleEdit} 
                style={{ 
                  padding: '10px 16px',
                  backgroundColor: '#3498db',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                Edytuj
              </button>
              <button 
                onClick={handleDelete}
                style={{ 
                  padding: '10px 16px',
                  backgroundColor: '#e74c3c',
                  color: 'white',
                  border: 'none',
                  cursor: 'pointer',
                  borderRadius: '4px'
                }}
              >
                Usuń
              </button>
            </>
          )}
        </div>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '15px',
        marginBottom: '30px',
        padding: '20px',
        backgroundColor: '#ecf0f1',
        borderRadius: '8px'
      }}>
        <div style={{ color: '#2c3e50' }}>
          <strong>Kategoria:</strong> {recipe.category}
        </div>
        <div style={{ color: '#2c3e50' }}>
          <strong>Trudność:</strong> {recipe.difficulty}
        </div>
        <div style={{ color: '#2c3e50' }}>
          <strong>Czas:</strong> {recipe.time} min
        </div>
        <div style={{ color: '#2c3e50' }}>
          <strong>Ocena:</strong> {recipe.rating?.toFixed(1) || 'Brak'} ({recipe.ratingsCount || 0} ocen)
        </div>
      </div>

      {recipe.allergens && recipe.allergens.length > 0 && (
        <div style={{ 
          marginBottom: '30px', 
          padding: '15px', 
          backgroundColor: '#fff9e6', 
          borderRadius: '8px',
          border: '1px solid #f39c12'
        }}>
          <strong style={{ color: '#d68910' }}>⚠️ Alergeny:</strong> <span style={{ color: '#2c3e50' }}>{recipe.allergens.join(', ')}</span>
        </div>
      )}

      <div style={{ marginBottom: '30px' }}>
        <h2 style={{ color: '#34495e' }}>Składniki</h2>
        <ul style={{ lineHeight: '1.8', color: '#2c3e50' }}>
          {recipe.ingredients?.map((ingredient) => (
            <li key={ingredient.id} style={{ marginBottom: '8px' }}>
              {ingredient.name} - {ingredient.amount} {ingredient.unit}
            </li>
          ))}
        </ul>
      </div>

      <div style={{ marginBottom: '30px' }}>
        <h2 style={{ color: '#34495e' }}>Przygotowanie</h2>
        <ol style={{ lineHeight: '2', color: '#2c3e50' }}>
          {recipe.steps?.map((step) => (
            <li key={step.id} style={{ marginBottom: '15px' }}>
              {step.description}
            </li>
          ))}
        </ol>
      </div>

      <div style={{ 
        padding: '20px', 
        backgroundColor: '#ecf0f1', 
        borderRadius: '8px',
        marginBottom: '20px'
      }}>
        <h3 style={{ color: '#34495e', marginTop: 0 }}>
          {userRating > 0 ? 'Twoja ocena' : 'Oceń ten przepis'}
        </h3>
        {userRating > 0 && (
          <p style={{ color: '#7f8c8d', fontSize: '14px', marginTop: '5px', marginBottom: '10px', textAlign: 'center' }}>
            Możesz zmienić swoją ocenę klikając na inną gwiazdkę
          </p>
        )}
        <StarRating
          rating={userRating}
          onRate={handleRating}
          disabled={!isAuthenticated}
          size="large"
        />
        {!isAuthenticated && (
          <p style={{ color: '#7f8c8d', fontSize: '14px', marginTop: '10px', textAlign: 'center' }}>
            Zaloguj się, aby ocenić ten przepis
          </p>
        )}
      </div>

      <div style={{ textAlign: 'center' }}>
        <button 
          onClick={() => navigate('/')}
          style={{ 
            padding: '12px 24px',
            backgroundColor: '#95a5a6',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '16px'
          }}
        >
          ← Powrót do listy przepisów
        </button>
      </div>
    </div>
  );
};

export default RecipeDetails;