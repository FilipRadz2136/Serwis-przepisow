import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';
import { deleteRecipe, rateRecipe } from '../../../app/recipesSlice';
import { toggleFavorite } from '../../../app/authSlice';
import { RootState, AppDispatch } from '../../../app/store';

const RecipeDetails = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const recipe = useSelector((state: RootState) => 
    state.recipes.recipes.find(r => r.id === parseInt(id!))
  );
  const { currentUser, isAuthenticated } = useSelector((state: RootState) => state.auth);
  const [userRating, setUserRating] = useState<number>(0);

  if (!recipe) {
    return <div style={{ padding: '20px' }}>Przepis nie został znaleziony</div>;
  }

  const isFavorite = currentUser?.favorites?.includes(recipe.id);

  const handleRating = (rating: number) => {
    if (!isAuthenticated) {
      alert('Musisz być zalogowany, aby ocenić przepis');
      return;
    }
    setUserRating(rating);
    dispatch(rateRecipe({ recipeId: recipe.id, rating }));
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
    <div style={{ maxWidth: '900px', margin: '20px auto', padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '20px' }}>
        <div>
          <h1>{recipe.title}</h1>
          <p style={{ color: '#666', fontSize: '18px' }}>{recipe.description}</p>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button 
            onClick={handleToggleFavorite}
            style={{ 
              padding: '8px 16px',
              backgroundColor: isFavorite ? '#ffc107' : '#e9ecef',
              border: 'none',
              cursor: 'pointer',
              borderRadius: '4px'
            }}
          >
            {isFavorite ? '★ Ulubione' : '☆ Dodaj do ulubionych'}
          </button>
          {isAuthenticated && (
            <>
              <button onClick={handleEdit} style={{ padding: '8px 16px' }}>
                Edytuj
              </button>
              <button 
                onClick={handleDelete}
                style={{ 
                  padding: '8px 16px',
                  backgroundColor: '#dc3545',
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
        padding: '15px',
        backgroundColor: '#f8f9fa',
        borderRadius: '8px'
      }}>
        <div>
          <strong>Kategoria:</strong> {recipe.category}
        </div>
        <div>
          <strong>Trudność:</strong> {recipe.difficulty}
        </div>
        <div>
          <strong>Czas:</strong> {recipe.time} min
        </div>
        <div>
          <strong>Ocena:</strong> {recipe.rating?.toFixed(1) || 'Brak'} ({recipe.ratingsCount || 0} ocen)
        </div>
      </div>

      {recipe.allergens && recipe.allergens.length > 0 && (
        <div style={{ marginBottom: '30px', padding: '15px', backgroundColor: '#fff3cd', borderRadius: '8px' }}>
          <strong>⚠️ Alergeny:</strong> {recipe.allergens.join(', ')}
        </div>
      )}

      <div style={{ marginBottom: '30px' }}>
        <h2>Składniki</h2>
        <ul style={{ lineHeight: '1.8' }}>
          {recipe.ingredients?.map((ingredient) => (
            <li key={ingredient.id}>
              {ingredient.name} - {ingredient.amount} {ingredient.unit}
            </li>
          ))}
        </ul>
      </div>

      <div style={{ marginBottom: '30px' }}>
        <h2>Przygotowanie</h2>
        <ol style={{ lineHeight: '2' }}>
          {recipe.steps?.map((step) => (
            <li key={step.id} style={{ marginBottom: '10px' }}>
              {step.description}
            </li>
          ))}
        </ol>
      </div>

      <div style={{ 
        padding: '20px', 
        backgroundColor: '#f8f9fa', 
        borderRadius: '8px',
        marginBottom: '20px'
      }}>
        <h3>Oceń ten przepis</h3>
        <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
          {[1, 2, 3, 4, 5].map(star => (
            <button
              key={star}
              onClick={() => handleRating(star)}
              style={{
                fontSize: '24px',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: star <= userRating ? '#ffc107' : '#ccc'
              }}
            >
              ★
            </button>
          ))}
        </div>
      </div>

      <button 
        onClick={() => navigate('/')}
        style={{ padding: '10px 20px' }}
      >
        ← Powrót do listy przepisów
      </button>
    </div>
  );
};

export default RecipeDetails;
