import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateUserAllergens, logout } from '../../../app/authSlice';
import { useNavigate } from 'react-router-dom';
import { RootState, AppDispatch } from '../../../app/store';

const commonAllergens = [
  'Gluten',
  'Laktoza',
  'Jajka',
  'Orzechy',
  'Soja',
  'Ryby',
  'Skorupiaki',
  'Seler',
  'Gorczyca',
  'Sezam'
];

const UserProfile = () => {
  const { currentUser, isAuthenticated } = useSelector((state: RootState) => state.auth);
  const recipes = useSelector((state: RootState) => state.recipes.recipes);
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const [selectedAllergens, setSelectedAllergens] = useState<string[]>(
    currentUser?.allergens || []
  );

  if (!isAuthenticated) {
    navigate('/login');
    return null;
  }

  const favoriteRecipes = recipes.filter(recipe => 
    currentUser?.favorites?.includes(recipe.id)
  );

  const handleAllergenToggle = (allergen: string) => {
    const newAllergens = selectedAllergens.includes(allergen)
      ? selectedAllergens.filter(a => a !== allergen)
      : [...selectedAllergens, allergen];
    
    setSelectedAllergens(newAllergens);
    dispatch(updateUserAllergens(newAllergens));
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <div style={{ maxWidth: '800px', margin: '20px auto', padding: '20px' }}>
      <h2>Profil użytkownika</h2>
      
      <div style={{ marginBottom: '30px', padding: '15px', border: '1px solid #ddd' }}>
        <h3>Informacje o koncie</h3>
        <p><strong>Nazwa użytkownika:</strong> {currentUser?.username}</p>
        <p><strong>Email:</strong> {currentUser?.email}</p>
      </div>

      <div style={{ marginBottom: '30px', padding: '15px', border: '1px solid #ddd' }}>
        <h3>Moje alergeny</h3>
        <p style={{ fontSize: '14px', color: '#666', marginBottom: '10px' }}>
          Zaznacz alergeny, których należy unikać:
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '10px' }}>
          {commonAllergens.map(allergen => (
            <label key={allergen} style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={selectedAllergens.includes(allergen)}
                onChange={() => handleAllergenToggle(allergen)}
                style={{ marginRight: '5px' }}
              />
              {allergen}
            </label>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: '30px', padding: '15px', border: '1px solid #ddd' }}>
        <h3>Ulubione przepisy ({favoriteRecipes.length})</h3>
        {favoriteRecipes.length === 0 ? (
          <p style={{ color: '#666' }}>Nie masz jeszcze ulubionych przepisów</p>
        ) : (
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {favoriteRecipes.map(recipe => (
              <li 
                key={recipe.id} 
                style={{ 
                  padding: '10px', 
                  borderBottom: '1px solid #eee',
                  cursor: 'pointer'
                }}
                onClick={() => navigate(`/recipe/${recipe.id}`)}
              >
                <strong>{recipe.title}</strong> - {recipe.category}
              </li>
            ))}
          </ul>
        )}
      </div>

      <button 
        onClick={handleLogout}
        style={{ 
          padding: '10px 20px', 
          backgroundColor: '#dc3545', 
          color: 'white', 
          border: 'none',
          cursor: 'pointer'
        }}
      >
        Wyloguj się
      </button>
    </div>
  );
};

export default UserProfile;
