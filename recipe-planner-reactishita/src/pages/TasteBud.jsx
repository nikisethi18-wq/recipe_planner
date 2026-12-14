
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { saveApiRecipe } from "../apiRecipes.js";

const tastes = [
  { name: "Spicy", emoji: "🌶️", category: "Chicken" },
  { name: "Sweet", emoji: "🍫", category: "Dessert" },
  { name: "Sour & Tangy", emoji: "🍋", category: "Seafood" },
  { name: "Cheesy", emoji: "🧀", category: "Pasta" },
];

export default function TasteBud() {
  const [selectedTaste, setSelectedTaste] = useState("");
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  async function selectTaste(taste) {
    setSelectedTaste(taste.name);
    setMeals([]);
    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?c=${encodeURIComponent(taste.category)}`
      );

      if (!response.ok) {
        throw new Error("Could not fetch recipes");
      }

      const data = await response.json();

if (!data.meals || data.meals.length === 0) {
  setError("No recipes found. Try another taste!");
  return;
} 

// Fetch complete details of all recipes
const detailedRecipes = await Promise.all(
  data.meals.map(async (meal) => {
    const detailsResponse = await fetch(
      `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${meal.idMeal}`
    );

    const detailsData = await detailsResponse.json();

    if (!detailsData.meals) return null;

    const fullMeal = detailsData.meals[0];

    // Extract ingredients
    const ingredients = [];

    for (let i = 1; i <= 20; i++) {
      const ingredient = fullMeal[`strIngredient${i}`];
      const measure = fullMeal[`strMeasure${i}`];

      if (ingredient && ingredient.trim()) {
        ingredients.push(`${measure || ""} ${ingredient}`.trim());
      }
    }

    const recipe = {
      id: `api-${fullMeal.idMeal}`,
      name: fullMeal.strMeal,
      image: fullMeal.strMealThumb,
      cuisine: fullMeal.strArea || "International",
      category: fullMeal.strCategory || "Other",
      time: "Not specified",
      difficulty: "Not specified",
      ingredients,
      instructions: fullMeal.strInstructions
        ? [fullMeal.strInstructions]
        : []
    };

    saveApiRecipe(recipe);

    return recipe;
  })
);

const validRecipes = detailedRecipes.filter(Boolean);

setMeals(validRecipes);

    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="container taste-page">
      <h1>What's Your Mood to Eat Today? 💚</h1>
      <p>Choose your taste and discover delicious recipes!</p>

      <div className="taste-bud-content">
        {tastes.map((taste) => (
          <button
            key={taste.name}
            className={`taste-bud-card ${
              selectedTaste === taste.name ? "active" : ""
            }`}
            onClick={() => selectTaste(taste)}
          >
            <span>{taste.emoji}</span>
            <h3>{taste.name}</h3>
          </button>
        ))}
      </div>

      {loading && <p>Finding delicious recipes...</p>}
      {error && <p className="error-message">{error}</p>}

      {meals.length > 0 && (
        <>
          <h2>{selectedTaste} Recipe Suggestions</h2>

          <div className="featured-grid">
            {meals.map((meal) => (
              <div className="recipe-card" key={meal.id}>
  <img
    src={meal.image}
    alt={meal.name}
  />

  <h3>{meal.name}</h3>
  <p>Explore this delicious recipe!</p>

  <button
    className="btn btn-primary btn-sm"
    onClick={() => navigate(`/recipe/${meal.id}`)}
  >
    View Recipe
  </button>
</div>
            ))}
          </div>
        </>
      )}
    </main>
  );
}
