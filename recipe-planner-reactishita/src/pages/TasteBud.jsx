
import { useState } from "react";
import { useNavigate } from "react-router-dom";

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
      setMeals(data.meals || []);

      if (!data.meals) {
        setError("No recipes found. Try another taste!");
      }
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
              <div className="recipe-card" key={meal.idMeal}>
                <img
                  src={meal.strMealThumb}
                  alt={meal.strMeal}
                />
                <h3>{meal.strMeal}</h3>
                <p>Explore this delicious recipe!</p>
              </div>
            ))}
          </div>
        </>
      )}
    </main>
  );
}
