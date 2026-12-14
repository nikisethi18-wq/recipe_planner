
import { useState } from "react";
import { saveApiRecipe } from "../apiRecipes.js";

const API = "https://www.themealdb.com/api/json/v1/1";

export default function SurpriseMe() {
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function getRandomRecipe(type) {
    setLoading(true);
    setError("");
    setRecipe(null);

    try {
      // First, get all Indian recipes
const response = await fetch(`${API}/filter.php?a=India`);      const data = await response.json();

      if (!data.meals || data.meals.length === 0) {
        throw new Error("No Indian recipes found.");
      }

      let indianRecipes = data.meals;

      // Filter vegetarian or non-vegetarian dishes
      if (type === "veg") {
        const vegResponse = await fetch(`${API}/filter.php?c=Vegetarian`);
        const vegData = await vegResponse.json();

        if (!vegData.meals) {
          throw new Error("No vegetarian recipes found.");
        }

        const vegIds = vegData.meals.map(meal => meal.idMeal);

        indianRecipes = indianRecipes.filter(meal =>
          vegIds.includes(meal.idMeal)
        );
      }

      if (type === "nonveg") {
        const nonVegCategories = [
          "Chicken",
          "Beef",
          "Lamb",
          "Pork",
          "Seafood"
        ];

        const categoryResults = await Promise.all(
          nonVegCategories.map(async category => {
            const res = await fetch(
              `${API}/filter.php?c=${category}`
            );
            const result = await res.json();
            return result.meals || [];
          })
        );

        const nonVegIds = new Set(
          categoryResults.flat().map(meal => meal.idMeal)
        );

        indianRecipes = indianRecipes.filter(meal =>
          nonVegIds.has(meal.idMeal)
        );
      }

      if (indianRecipes.length === 0) {
        throw new Error("No dishes found in this category. Try another option.");
      }

      // Select a random Indian recipe
      const randomIndex = Math.floor(
        Math.random() * indianRecipes.length
      );

      const selectedMeal = indianRecipes[randomIndex];

      // Get complete recipe details
      const detailsResponse = await fetch(
        `${API}/lookup.php?i=${selectedMeal.idMeal}`
      );

      const detailsData = await detailsResponse.json();

      if (!detailsData.meals) {
        throw new Error("Recipe details not found.");
      }

      const meal = detailsData.meals[0];

      // Extract ingredients
      const ingredients = [];

      for (let i = 1; i <= 20; i++) {
        const ingredient = meal[`strIngredient${i}`];
        const measure = meal[`strMeasure${i}`];

        if (ingredient && ingredient.trim() !== "") {
          ingredients.push(
            `${measure || ""} ${ingredient}`.trim()
          );
        }
      }

      const formattedRecipe = {
  id: `api-${meal.idMeal}`,
  name: meal.strMeal,
  image: meal.strMealThumb,
  category: meal.strCategory || "Other",
  cuisine: meal.strArea || "International",
  time: "Not specified",
  difficulty: "Not specified",
  ingredients,
  instructions: meal.strInstructions
    ? [meal.strInstructions]
    : []
};

// Save recipe for Similar Recipe Suggestions
saveApiRecipe(formattedRecipe);

setRecipe(formattedRecipe);

    } catch (err) {
      setError(
        err.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="container surprise-page">

      <section className="surprise-hero">
        <h1 className="section-title">Surprise Me!</h1>

        <p className="section-subtitle">
          Can't decide what to eat today?
          Discover a delicious Indian dish!
        </p>

        <div className="surprise-buttons">

          <button
            className="btn btn-primary"
            onClick={() => getRandomRecipe("all")}
            disabled={loading}
          >
            Surprise Me
          </button>

          <button
            className="btn btn-outline"
            onClick={() => getRandomRecipe("veg")}
            disabled={loading}
          >
            Veg
          </button>

          <button
            className="btn btn-outline"
            onClick={() => getRandomRecipe("nonveg")}
            disabled={loading}
          >
            Non-Veg
          </button>

        </div>
      </section>

      {loading && (
        <p className="surprise-message">
          Finding a delicious Indian dish for you...
        </p>
      )}

      {error && (
        <p className="surprise-message surprise-error">
          {error}
        </p>
      )}

      {recipe && !loading && (
        <section className="surprise-result">

          <div className="surprise-recipe-header">
            <h2>{recipe.name}</h2>
            <p>
              {recipe.category} | {recipe.cuisine}
            </p>
          </div>

          <img
            src={recipe.image}
            alt={recipe.name}
            className="surprise-recipe-image"
          />

          <div className="surprise-details">

            <section>
              <h2>Ingredients</h2>

              <ul>
                {recipe.ingredients.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </section>

            <section>
              <h2>Instructions</h2>

              <div className="surprise-instructions">
  {recipe.instructions.map((item, index) => (
    <p key={index}>{item}</p>
  ))}
</div>
            </section>

          </div>

          <button
            className="btn btn-primary"
            onClick={() => getRandomRecipe("all")}
          >
            Try Another Recipe
          </button>

        </section>
      )}

      <style>{`
        .surprise-page {
          padding-top: 45px;
          padding-bottom: 60px;
        }

        .surprise-hero {
          text-align: center;
          padding: 35px 20px;
          background: #f0f5ed;
          border-radius: 18px;
          margin-bottom: 35px;
        }

        .surprise-buttons {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 15px;
          margin-top: 25px;
        }

        .surprise-message {
          text-align: center;
          padding: 30px;
          color: #526b50;
          font-size: 18px;
        }

        .surprise-error {
          color: #b33a3a;
        }

        .surprise-result {
          max-width: 950px;
          margin: 35px auto;
          padding: 30px;
          background: white;
          border-radius: 18px;
          box-shadow: 0 5px 25px rgba(0,0,0,0.08);
          text-align: center;
        }

        .surprise-recipe-header h2 {
          color: #526b50;
          margin-bottom: 8px;
        }

        .surprise-recipe-header p {
          color: #777;
          margin-bottom: 22px;
        }

        .surprise-recipe-image {
          width: 100%;
          max-width: 600px;
          height: 350px;
          object-fit: cover;
          border-radius: 15px;
        }

        .surprise-details {
          display: grid;
          grid-template-columns: 1fr 1.5fr;
          gap: 35px;
          text-align: left;
          margin: 35px 0;
        }

        .surprise-details h2 {
          color: #526b50;
          margin-bottom: 15px;
        }

        .surprise-details li {
          margin-bottom: 10px;
          line-height: 1.6;
        }

        .surprise-instructions {
          line-height: 1.8;
          white-space: pre-line;
        }

        @media (max-width: 700px) {
          .surprise-details {
            grid-template-columns: 1fr;
          }

          .surprise-recipe-image {
            height: 250px;
          }

          .surprise-result {
            padding: 18px;
          }
        }
      `}</style>

    </main>
  );
}
