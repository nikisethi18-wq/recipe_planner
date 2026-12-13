
import { Link, useParams } from "react-router-dom";
import { recipes } from "../recipes.js";
import RecipeCard from "../components/RecipeCard.jsx";
import StarRating from "../components/StarRating.jsx";

function getSimilarRecipes(currentRecipe) {
  const currentIngredients = currentRecipe.ingredients.map(item =>
    item.toLowerCase().replace(/[0-9½¼¾.,]/g, "").trim()
  );

  return recipes
    .filter(recipe => recipe.id !== currentRecipe.id)
    .map(recipe => {
      const commonIngredients = recipe.ingredients.filter(item => {
        const ingredient = item.toLowerCase().replace(/[0-9½¼¾.,]/g, "").trim();

        return currentIngredients.some(current =>
          current.includes(ingredient) || ingredient.includes(current)
        );
      }).length;

      let score = commonIngredients * 2;

      if (recipe.cuisine === currentRecipe.cuisine) {
        score += 3;
      }

      if (recipe.category === currentRecipe.category) {
        score += 2;
      }

      return { ...recipe, similarityScore: score };
    })
    .filter(recipe => recipe.similarityScore > 0)
    .sort((a, b) => b.similarityScore - a.similarityScore)
    .slice(0, 3);
}

export default function RecipeDetails() {
  const { id } = useParams();

  const recipe = recipes.find(
    r => String(r.id) === String(id)
  );

  if (!recipe) {
    return (
      <main className="container">
        <h1 className="section-title">Recipe not found</h1>
        <Link to="/recipes" className="btn btn-primary">
          Browse Recipes
        </Link>
      </main>
    );
  }

  const similarRecipes = getSimilarRecipes(recipe);

  return (
    <main className="container">
      <Link to="/recipes" className="btn btn-outline btn-sm">
        ← All Recipes
      </Link>

      <h1 className="section-title">{recipe.name}</h1>

      <p className="section-subtitle">
        {recipe.cuisine} · {recipe.category} · {recipe.time} · {recipe.difficulty}
      </p>

      <StarRating recipeId={recipe.id} recipeName={recipe.name} />

      <img
        className="recipe-detail-image"
        src={recipe.image}
        alt={recipe.name}
      />

      <div className="recipe-details-columns">
        <section>
          <h2 className="section-title">Ingredients</h2>
          <ul>
            {recipe.ingredients.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="section-title">Instructions</h2>
          <ol>
            {recipe.instructions.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ol>
        </section>
      </div>

      <section className="similar-recipes-section">
        <h2 className="section-title">You May Also Like</h2>
        <p className="section-subtitle">
          Discover recipes with similar ingredients and cuisine.
        </p>

        {similarRecipes.length > 0 ? (
          <div className="recipe-grid">
            {similarRecipes.map(item => (
              <RecipeCard key={item.id} recipe={item} />
            ))}
          </div>
        ) : (
          <p>No similar recipes found.</p>
        )}
      </section>
    </main>
  );
}
