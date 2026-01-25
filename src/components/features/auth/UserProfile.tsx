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
    <div style={{ 
      maxWidth: '800px', 
      margin: '20px auto', 
      padding: '30px',
      backgroundColor: '#ffffff',
      borderRadius: '8px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      width: '100%'
    }}>
      <h2 style={{ color: '#2c3e50', textAlign: 'center', marginTop: 0 }}>Profil użytkownika</h2>
      
      <div style={{ 
        marginBottom: '30px', 
        padding: '20px', 
        border: '1px solid #bdc3c7',
        borderRadius: '8px',
        backgroundColor: '#f8f9fa'
      }}>
        <h3 style={{ color: '#34495e', marginTop: 0 }}>Informacje o koncie</h3>
        <p style={{ color: '#2c3e50' }}><strong>Nazwa użytkownika:</strong> {currentUser?.username}</p>
        <p style={{ color: '#2c3e50' }}><strong>Email:</strong> {currentUser?.email}</p>
      </div>

      <div style={{ 
        marginBottom: '30px', 
        padding: '20px', 
        border: '1px solid #bdc3c7',
        borderRadius: '8px',
        backgroundColor: '#f8f9fa'
      }}>
        <h3 style={{ color: '#34495e', marginTop: 0 }}>Moje alergeny</h3>
        <p style={{ fontSize: '14px', color: '#7f8c8d', marginBottom: '15px' }}>
          Zaznacz alergeny, których należy unikać:
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '10px' }}>
          {commonAllergens.map(allergen => (
            <label key={allergen} style={{ display: 'flex', alignItems: 'center', cursor: 'pointer', color: '#2c3e50' }}>
              <input
                type="checkbox"
                checked={selectedAllergens.includes(allergen)}
                onChange={() => handleAllergenToggle(allergen)}
                style={{ marginRight: '8px' }}
              />
              {allergen}
            </label>
          ))}
        </div>
      </div>

      <div style={{ 
        marginBottom: '30px', 
        padding: '20px', 
        border: '1px solid #bdc3c7',
        borderRadius: '8px',
        backgroundColor: '#f8f9fa'
      }}>
        <h3 style={{ color: '#34495e', marginTop: 0 }}>Ulubione przepisy ({favoriteRecipes.length})</h3>
        {favoriteRecipes.length === 0 ? (
          <p style={{ color: '#7f8c8d', textAlign: 'center' }}>Nie masz jeszcze ulubionych przepisów</p>
        ) : (
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {favoriteRecipes.map(recipe => (
              <li 
                key={recipe.id} 
                style={{ 
                  padding: '12px', 
                  borderBottom: '1px solid #bdc3c7',
                  cursor: 'pointer',
                  color: '#2c3e50',
                  transition: 'background-color 0.2s'
                }}
                onClick={() => navigate(`/recipe/${recipe.id}`)}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#ecf0f1'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
              >
                <strong>{recipe.title}</strong> - {recipe.category}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div style={{ textAlign: 'center' }}>
        <button 
          onClick={handleLogout}
          style={{ 
            padding: '12px 24px', 
            backgroundColor: '#e74c3c', 
            color: 'white', 
            border: 'none',
            cursor: 'pointer',
            borderRadius: '4px',
            fontSize: '16px',
            fontWeight: '500'
          }}
        >
          Wyloguj się
        </button>
      </div>
    </div>
  );
};

export default UserProfile;
