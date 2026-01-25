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
      padding: '20px', 
      backgroundColor: '#f8f9fa', 
      borderRadius: '8px',
      marginBottom: '20px'
    }}>
      <h3>Filtry i sortowanie</h3>
      
      <div style={{ marginBottom: '15px' }}>
        <label style={{ display: 'block', marginBottom: '5px' }}>Wyszukaj:</label>
        <input
          type="text"
          value={filters.searchTerm}
          onChange={(e) => handleFilterChange('searchTerm', e.target.value)}
          placeholder="Szukaj po nazwie..."
          style={{ width: '100%', padding: '8px' }}
        />
      </div>

      <div style={{ marginBottom: '15px' }}>
        <label style={{ display: 'block', marginBottom: '5px' }}>Kategoria:</label>
        <select
          value={filters.category}
          onChange={(e) => handleFilterChange('category', e.target.value)}
          style={{ width: '100%', padding: '8px' }}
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

      <div style={{ marginBottom: '15px' }}>
        <label style={{ display: 'block', marginBottom: '5px' }}>Trudność:</label>
        <select
          value={filters.difficulty}
          onChange={(e) => handleFilterChange('difficulty', e.target.value)}
          style={{ width: '100%', padding: '8px' }}
        >
          <option value="">Wszystkie</option>
          <option value="ŁATWY">Łatwy</option>
          <option value="ŚREDNI">Średni</option>
          <option value="TRUDNY">Trudny</option>
        </select>
      </div>

      <div style={{ marginBottom: '15px' }}>
        <label style={{ display: 'block', marginBottom: '10px' }}>Wykluczające alergeny:</label>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', 
          gap: '8px',
          maxHeight: '120px',
          overflowY: 'auto'
        }}>
          {commonAllergens.map(allergen => (
            <label key={allergen} style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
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

      <div style={{ marginBottom: '15px' }}>
        <label style={{ display: 'block', marginBottom: '5px' }}>Sortuj według:</label>
        <div style={{ display: 'flex', gap: '10px' }}>
          <select
            value={sortBy}
            onChange={(e) => dispatch(setSortBy(e.target.value as 'created' | 'rating' | 'time' | 'title'))}
            style={{ flex: 1, padding: '8px' }}
          >
            <option value="created">Data dodania</option>
            <option value="rating">Ocena</option>
            <option value="time">Czas przygotowania</option>
            <option value="title">Nazwa</option>
          </select>
          <select
            value={sortOrder}
            onChange={(e) => dispatch(setSortOrder(e.target.value as 'asc' | 'desc'))}
            style={{ padding: '8px' }}
          >
            <option value="asc">Rosnąco</option>
            <option value="desc">Malejąco</option>
          </select>
        </div>
      </div>

      <button 
        onClick={handleClearFilters}
        style={{ 
          padding: '8px 16px',
          backgroundColor: '#6c757d',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        Wyczyść filtry
      </button>
    </div>
  );
};

export default RecipeFilters;
