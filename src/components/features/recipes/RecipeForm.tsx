import { useState, ChangeEvent, FormEvent } from 'react';
import { useDispatch } from 'react-redux';
import { addRecipe, updateRecipe } from '../../../app/recipesSlice';
import { useNavigate } from 'react-router-dom';
import { Recipe, Ingredient, Step, Difficulty } from '../../../types';
import { AppDispatch } from '../../../app/store';

const commonAllergens = [
  'Gluten', 'Laktoza', 'Jajka', 'Orzechy', 'Soja', 
  'Ryby', 'Skorupiaki', 'Seler', 'Gorczyca', 'Sezam'
];

interface RecipeFormData {
  title: string;
  description: string;
  category: string;
  difficulty: Difficulty;
  time: number;
  allergens: string[];
  ingredients: Ingredient[];
  steps: Step[];
}

interface RecipeFormProps {
  recipe?: Recipe | null;
  isEdit?: boolean;
}

const RecipeForm = ({ recipe = null, isEdit = false }: RecipeFormProps) => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const [formData, setFormData] = useState<RecipeFormData>({
    title: recipe?.title || '',
    description: recipe?.description || '',
    category: recipe?.category || '',
    difficulty: recipe?.difficulty || 'ŁATWY',
    time: recipe?.time || 0,
    allergens: recipe?.allergens || [],
    ingredients: recipe?.ingredients || [{ id: 1, name: '', unit: '', amount: 0 }],
    steps: recipe?.steps || [{ id: 1, description: '' }]
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleAllergenToggle = (allergen: string) => {
    const newAllergens = formData.allergens.includes(allergen)
      ? formData.allergens.filter(a => a !== allergen)
      : [...formData.allergens, allergen];
    setFormData({ ...formData, allergens: newAllergens });
  };

  const handleIngredientChange = (id: number, field: keyof Ingredient, value: string | number) => {
    const newIngredients = formData.ingredients.map(ing =>
      ing.id === id ? { ...ing, [field]: value } : ing
    );
    setFormData({ ...formData, ingredients: newIngredients });
  };

  const addIngredient = () => {
    const newId = Math.max(0, ...formData.ingredients.map(i => i.id)) + 1;
    setFormData({
      ...formData,
      ingredients: [...formData.ingredients, { id: newId, name: '', unit: '', amount: 0 }]
    });
  };

  const removeIngredient = (id: number) => {
    setFormData({
      ...formData,
      ingredients: formData.ingredients.filter(ing => ing.id !== id)
    });
  };

  const handleStepChange = (id: number, value: string) => {
    const newSteps = formData.steps.map(step =>
      step.id === id ? { ...step, description: value } : step
    );
    setFormData({ ...formData, steps: newSteps });
  };

  const addStep = () => {
    const newId = Math.max(0, ...formData.steps.map(s => s.id)) + 1;
    setFormData({
      ...formData,
      steps: [...formData.steps, { id: newId, description: '' }]
    });
  };

  const removeStep = (id: number) => {
    setFormData({
      ...formData,
      steps: formData.steps.filter(step => step.id !== id)
    });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (isEdit && recipe) {
      dispatch(updateRecipe({ ...formData, id: recipe.id }));
    } else {
      dispatch(addRecipe(formData));
    }
    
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
      <h2 style={{ color: '#2c3e50', textAlign: 'center', marginTop: 0 }}>
        {isEdit ? 'Edytuj przepis' : 'Dodaj nowy przepis'}
      </h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '8px', color: '#34495e', fontWeight: '500' }}>Tytuł:</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '10px', boxSizing: 'border-box' }}
          />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '8px', color: '#34495e', fontWeight: '500' }}>Opis:</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            rows={3}
            style={{ width: '100%', padding: '10px', boxSizing: 'border-box' }}
          />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '8px', color: '#34495e', fontWeight: '500' }}>Kategoria:</label>
          <input
            type="text"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
            placeholder="np. Śniadanie, Obiad, Deser"
            style={{ width: '100%', padding: '10px', boxSizing: 'border-box' }}
          />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '8px', color: '#34495e', fontWeight: '500' }}>Trudność:</label>
          <select
            name="difficulty"
            value={formData.difficulty}
            onChange={handleChange}
            style={{ width: '100%', padding: '10px', boxSizing: 'border-box' }}
          >
            <option value="ŁATWY">Łatwy</option>
            <option value="ŚREDNI">Średni</option>
            <option value="TRUDNY">Trudny</option>
          </select>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '8px', color: '#34495e', fontWeight: '500' }}>Czas przygotowania (minuty):</label>
          <input
            type="number"
            name="time"
            value={formData.time}
            onChange={handleChange}
            required
            min="1"
            style={{ width: '100%', padding: '10px', boxSizing: 'border-box' }}
          />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '10px', color: '#34495e', fontWeight: '500' }}>Alergeny:</label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: '8px' }}>
            {commonAllergens.map(allergen => (
              <label key={allergen} style={{ display: 'flex', alignItems: 'center', cursor: 'pointer', color: '#2c3e50' }}>
                <input
                  type="checkbox"
                  checked={formData.allergens.includes(allergen)}
                  onChange={() => handleAllergenToggle(allergen)}
                  style={{ marginRight: '8px' }}
                />
                {allergen}
              </label>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '10px', color: '#34495e', fontWeight: '500' }}>Składniki:</label>
          {formData.ingredients.map((ingredient) => (
            <div key={ingredient.id} style={{ display: 'flex', gap: '10px', marginBottom: '8px', alignItems: 'center' }}>
              <input
                type="text"
                placeholder="Nazwa"
                value={ingredient.name}
                onChange={(e) => handleIngredientChange(ingredient.id, 'name', e.target.value)}
                required
                style={{ flex: 2, padding: '10px' }}
              />
              <input
                type="number"
                placeholder="Ilość"
                value={ingredient.amount}
                onChange={(e) => handleIngredientChange(ingredient.id, 'amount', parseFloat(e.target.value))}
                required
                min="0"
                step="0.1"
                style={{ flex: 1, padding: '10px' }}
              />
              <input
                type="text"
                placeholder="Jednostka"
                value={ingredient.unit}
                onChange={(e) => handleIngredientChange(ingredient.id, 'unit', e.target.value)}
                required
                style={{ flex: 1, padding: '10px' }}
              />
              {formData.ingredients.length > 1 && (
                <button 
                  type="button" 
                  onClick={() => removeIngredient(ingredient.id)} 
                  style={{ 
                    padding: '10px 16px',
                    backgroundColor: '#e74c3c',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  Usuń
                </button>
              )}
            </div>
          ))}
          <button 
            type="button" 
            onClick={addIngredient} 
            style={{ 
              padding: '10px 16px', 
              marginTop: '5px',
              backgroundColor: '#3498db',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            + Dodaj składnik
          </button>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '10px', color: '#34495e', fontWeight: '500' }}>Kroki przygotowania:</label>
          {formData.steps.map((step, index) => (
            <div key={step.id} style={{ display: 'flex', gap: '10px', marginBottom: '8px', alignItems: 'flex-start' }}>
              <span style={{ padding: '10px', minWidth: '30px', color: '#34495e', fontWeight: '500' }}>{index + 1}.</span>
              <textarea
                placeholder="Opis kroku"
                value={step.description}
                onChange={(e) => handleStepChange(step.id, e.target.value)}
                required
                rows={2}
                style={{ flex: 1, padding: '10px' }}
              />
              {formData.steps.length > 1 && (
                <button 
                  type="button" 
                  onClick={() => removeStep(step.id)} 
                  style={{ 
                    padding: '10px 16px',
                    backgroundColor: '#e74c3c',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  Usuń
                </button>
              )}
            </div>
          ))}
          <button 
            type="button" 
            onClick={addStep} 
            style={{ 
              padding: '10px 16px', 
              marginTop: '5px',
              backgroundColor: '#3498db',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            + Dodaj krok
          </button>
        </div>

        <div style={{ marginTop: '30px', display: 'flex', gap: '10px', justifyContent: 'center' }}>
          <button 
            type="submit" 
            style={{ 
              padding: '12px 24px', 
              backgroundColor: '#27ae60', 
              color: 'white', 
              border: 'none', 
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: '500'
            }}
          >
            {isEdit ? 'Zapisz zmiany' : 'Dodaj przepis'}
          </button>
          <button 
            type="button" 
            onClick={() => navigate(-1)} 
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
            Anuluj
          </button>
        </div>
      </form>
    </div>
  );
};

export default RecipeForm;
