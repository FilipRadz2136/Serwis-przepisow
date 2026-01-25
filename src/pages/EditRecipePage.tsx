import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import RecipeForm from '../components/features/recipes/RecipeForm';
import { RootState } from '../app/store';

const EditRecipePage = () => {
  const { id } = useParams<{ id: string }>();
  const recipe = useSelector((state: RootState) => 
    state.recipes.recipes.find(r => r.id === parseInt(id!))
  );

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

  return <RecipeForm recipe={recipe} isEdit={true} />;
};

export default EditRecipePage;
