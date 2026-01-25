import { useSelector, useDispatch } from 'react-redux';
import { setFilters, clearFilters, setSortBy, setSortOrder } from '../../../app/recipesSlice';
import { RootState, AppDispatch } from '../../../app/store';

const commonAllergens = [
  'Gluten', 'Laktoza', 'Jajka', 'Orzechy', 'Soja', 
  'Ryby', 'Skorupiaki', 'Seler', 'Gorczyca', 'Sezam'
];

const RecipeFilters = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { filters, sortBy, sortOrder } = useSelector((state: RootState) => state.recipes);

  const handleFilterChange = (filterType: string, value: string) => {
    dispatch(setFilters({ [filterType]: value }));
  };

  const handleAllergenToggle = (allergen: string) => {
    const newAllergens = filters.allergens.includes(allergen)
      ? filters.allergens.filter(a => a !== allergen)
      : [...filters.allergens, allergen];
    dispatch(setFilters({ allergens: newAllergens }));
  };

  const handleClearFilters = () => {
    dispatch(clearFilters());
  };

  return (
    <div style={{ 
      width: "100%",
      maxWidth: "800px",
      margin: "0 auto",
      padding: '20px', 
      backgroundColor: '#ffffff', 
      borderRadius: '8px',
      marginBottom: '20px',
      boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
    }}>
      <h3 style={{ color: "#2c3e50", marginTop: 0 }}>Filtry i sortowanie</h3>
      
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
        gap: '15px',
        marginBottom: '20px'
      }}>
        <div>
          <label style={{ display: 'block', marginBottom: '8px', color: '#34495e', fontWeight: '500' }}>Wyszukaj:</label>
          <input
            type="text"
            value={filters.searchTerm}
            onChange={(e) => handleFilterChange('searchTerm', e.target.value)}
            placeholder="Szukaj po nazwie..."
            style={{ width: '100%', padding: '10px', boxSizing: 'border-box' }}
          />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '8px', color: '#34495e', fontWeight: '500' }}>Kategoria:</label>
          <select
            value={filters.category}
            onChange={(e) => handleFilterChange('category', e.target.value)}
            style={{ width: '100%', padding: '10px', boxSizing: 'border-box' }}
          >
            <option value="">Wszystkie</option>
            <option value="Śniadanie">Śniadanie</option>
            <option value="Obiad">Obiad</option>
            <option value="Kolacja">Kolacja</option>
            <option value="Deser">Deser</option>
            <option value="Sałatka">Sałatka</option>
            <option value="Przekąska">Przekąska</option>
          </select>
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '8px', color: '#34495e', fontWeight: '500' }}>Trudność:</label>
          <select
            value={filters.difficulty}
            onChange={(e) => handleFilterChange('difficulty', e.target.value)}
            style={{ width: '100%', padding: '10px', boxSizing: 'border-box' }}
          >
            <option value="">Wszystkie</option>
            <option value="ŁATWY">Łatwy</option>
            <option value="ŚREDNI">Średni</option>
            <option value="TRUDNY">Trudny</option>
          </select>
        </div>
      </div>

      <div style={{ marginBottom: '15px' }}>
        <label style={{ display: 'block', marginBottom: '10px', color: '#34495e', fontWeight: '500' }}>Wykluczające alergeny:</label>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', 
          gap: '8px',
          maxHeight: '120px',
          overflowY: 'auto'
        }}>
          {commonAllergens.map(allergen => (
            <label key={allergen} style={{ display: 'flex', alignItems: 'center', cursor: 'pointer', color: '#2c3e50' }}>
              <input
                type="checkbox"
                checked={filters.allergens.includes(allergen)}
                onChange={() => handleAllergenToggle(allergen)}
                style={{ marginRight: '5px' }}
              />
              <span style={{ fontSize: '14px' }}>{allergen}</span>
            </label>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', marginBottom: '8px', color: '#34495e', fontWeight: '500' }}>Sortuj według:</label>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'stretch' }}>
          <select
            value={sortBy}
            onChange={(e) => dispatch(setSortBy(e.target.value as 'created' | 'rating' | 'time' | 'title'))}
            style={{ flex: 1, padding: '10px', boxSizing: 'border-box' }}
          >
            <option value="created">Data dodania</option>
            <option value="rating">Ocena</option>
            <option value="time">Czas przygotowania</option>
            <option value="title">Nazwa</option>
          </select>
          <select
            value={sortOrder}
            onChange={(e) => dispatch(setSortOrder(e.target.value as 'asc' | 'desc'))}
            style={{ padding: '10px', boxSizing: 'border-box' }}
          >
            <option value="asc">Rosnąco</option>
            <option value="desc">Malejąco</option>
          </select>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <button 
          onClick={handleClearFilters}
          style={{ 
            padding: '10px 20px',
            backgroundColor: '#95a5a6',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: '500'
          }}
        >
          Wyczyść filtry
        </button>
      </div>
    </div>
  );
};

export default RecipeFilters;
