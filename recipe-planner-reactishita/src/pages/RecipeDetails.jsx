
import { Link, useParams } from "react-router-dom";
import { recipes } from "../recipes.js";
import RecipeCard from "../components/RecipeCard.jsx";
import StarRating from "../components/StarRating.jsx";
import { getApiRecipe } from "../apiRecipes.js";
import { getAllApiRecipes } from "../apiRecipes.js";

function getSimilarRecipes(currentRecipe) {
  const allRecipes = [
    ...recipes,
    ...getAllApiRecipes()
  ];

  const normalize = (item) =>
    item.toLowerCase()
      .replace(/[0-9½¼¾.,]/g, "")
      .trim();

  const currentIngredients = (currentRecipe.ingredients || []).map(normalize);

  const scoredRecipes = allRecipes
    .filter(recipe => String(recipe.id) !== String(currentRecipe.id))
    .map(recipe => {
      const ingredients = (recipe.ingredients || []).map(normalize);

      const commonIngredients = ingredients.filter(ingredient =>
        currentIngredients.some(current =>
          current.includes(ingredient) ||
          ingredient.includes(current)
        )
      ).length;

      let score = commonIngredients * 2;

      if (recipe.cuisine === currentRecipe.cuisine) score += 3;
      if (recipe.category === currentRecipe.category) score += 2;

      return { ...recipe, similarityScore: score };
    })
    .sort((a, b) => b.similarityScore - a.similarityScore);

  return scoredRecipes.slice(0, 9);
}

    

export default function RecipeDetails() {
  const { id } = useParams();

  const recipe =
  recipes.find(r => String(r.id) === String(id)) ||
  getApiRecipe(id);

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
