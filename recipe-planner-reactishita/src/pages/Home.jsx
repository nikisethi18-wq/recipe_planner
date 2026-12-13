
import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { recipes } from "../recipes.js";
import RecipeCard from "../components/RecipeCard.jsx";

export default function Home() {
  const [search, setSearch] = useState("");
  const [surpriseRecipe, setSurpriseRecipe] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const featured = useMemo(() => recipes.slice(0, 6), []);

  function submit(e) {
    e.preventDefault();
    navigate(`/recipes?search=${encodeURIComponent(search)}`);
  }

  async function surpriseMe() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "https://www.themealdb.com/api/json/v1/1/random.php"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch recipe");
      }

      const data = await response.json();

      setSurpriseRecipe(data.meals[0]);

    } catch (err) {
      setError("Oops! Could not find a recipe. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="container">

      <section className="hero" id="hero-section">

        <div className="hero-text">

          <span className="hero-eyebrow">
            🌿 Fresh &amp; Handpicked
          </span>

          <h1 className="hero-title">
            What are you <span className="gradient-text">craving</span> today?
          </h1>

          <p className="hero-description">
            Discover handpicked organic recipes, explore culinary delights,
            and save your favourite dishes in your personal recipe journal.
          </p>

          <form className="hero-search-box" onSubmit={submit}>

            <input
              className="search-input"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search for recipes (e.g. Pasta, Salad)..."
              aria-label="Search recipes"
            />

            <button type="submit" className="btn btn-primary">
              Search
            </button>

          </form>

          <div>
            <Link to="/recipes" className="btn btn-outline">
              Explore All Recipes →
            </Link>
          </div>

        </div>

      </section>


      {/* SURPRISE ME FEATURE */}

      <section className="surprise-section">

        <h2>Can't Decide What to Eat? 🎲</h2>

        <p>
          Let us surprise you with something delicious!
        </p>

        <button
          className="btn btn-primary"
          onClick={surpriseMe}
          disabled={loading}
        >
          {loading ? "Finding a Recipe..." : "🎲 Surprise Me!"}
        </button>

        {error && <p className="error-message">{error}</p>}

        {surpriseRecipe && (

          <div className="surprise-card">

            <img
              src={surpriseRecipe.strMealThumb}
              alt={surpriseRecipe.strMeal}
              className="surprise-image"
            />

            <div className="surprise-details">

              <h3>{surpriseRecipe.strMeal}</h3>

              <p>
                Category: {surpriseRecipe.strCategory}
              </p>

              <p>
                Cuisine: {surpriseRecipe.strArea}
              </p>

              <h4>Instructions</h4>

              <p>
                {surpriseRecipe.strInstructions}
              </p>

            </div>

          </div>

        )}

      </section>
{/* TASTE BUD FEATURE */}

<section className="taste-bud-section">

  <h2>What's Your Mood to Eat Today? 💚</h2>

  <p>Choose your craving and discover delicious recipes!</p>

  <button
    className="btn btn-primary"
    onClick={() => navigate("/taste-bud")}
  >
    Explore Taste Bud →
  </button>

</section>

      {/* FEATURED RECIPES */}

      <section className="featured-section">

        <h2 className="section-title">
          Featured Recipes
        </h2>

        <p className="section-subtitle">
          Handpicked simple recipes for your everyday kitchen.
        </p>

        <div className="featured-grid">

          {featured.map(recipe => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}

        </div>

      </section>

    </main>
  );
}
