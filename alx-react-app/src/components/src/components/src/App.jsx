// Import components
import WelcomeMessage from './components/WelcomeMessage';
import AddRecipeForm from './components/AddRecipeForm';
import RecipeList from './components/RecipeList';
import Header from './components/Header';
import MainContent from './components/MainContent';
import Footer from './components/Footer';

function App() {
  return (
    <div>
      {/* Welcome message */}
      <WelcomeMessage />

      {/* Recipe app */}
      <AddRecipeForm />
      <RecipeList />

      {/* Specific components */}
      <Header />
      <MainContent />
      <Footer />
    </div>
  );
}

export default App;
