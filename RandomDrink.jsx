import { useState } from "react";

const pairings = {
  biryani: [
    {
      name: "Sweet Lassi",
      category: "Traditional Indian Drink",
      ingredients: ["Curd", "Cold water", "Sugar", "Cardamom"],
      instructions: "Blend everything until smooth and creamy."
    },
    {
      name: "Jaljeera",
      category: "Indian Refreshing Drink",
      ingredients: ["Cold water", "Jaljeera powder", "Lemon juice", "Mint"],
      instructions: "Mix everything together and serve chilled."
    },
    {
      name: "Mint Cooler",
      category: "Refreshing Cooler",
      ingredients: ["Mint leaves", "Lemon juice", "Cold water", "Sugar"],
      instructions: "Blend mint and lemon juice. Add cold water and sugar."
    }
  ],

  chole: [
    {
      name: "Sweet Lassi",
      category: "Traditional Indian Drink",
      ingredients: ["Curd", "Water", "Sugar", "Cardamom"],
      instructions: "Blend all ingredients until creamy."
    },
    {
      name: "Jaljeera",
      category: "Indian Refreshing Drink",
      ingredients: ["Cold water", "Jaljeera powder", "Lemon juice", "Mint"],
      instructions: "Mix all ingredients and serve chilled."
    },
    {
      name: "Aam Panna",
      category: "Traditional Summer Drink",
      ingredients: ["Raw mango", "Mint", "Sugar", "Roasted cumin"],
      instructions: "Prepare raw mango pulp, mix with the other ingredients and chill."
    }
  ],

  paneer: [
    {
      name: "Mango Lassi",
      category: "Traditional Indian Drink",
      ingredients: ["Mango pulp", "Curd", "Sugar", "Cardamom"],
      instructions: "Blend all ingredients until smooth."
    },
    {
      name: "Cucumber Cooler",
      category: "Refreshing Cooler",
      ingredients: ["Cucumber", "Mint", "Lemon juice", "Water"],
      instructions: "Blend cucumber and mint. Add lemon juice and cold water."
    },
    {
      name: "Sweet Lime Juice",
      category: "Fresh Fruit Juice",
      ingredients: ["Sweet lime", "Water", "Sugar"],
      instructions: "Extract the juice, mix with water and serve chilled."
    }
  ],

  dosa: [
    {
      name: "Coconut Water",
      category: "Natural Refreshment",
      ingredients: ["Fresh coconut water", "Ice"],
      instructions: "Serve fresh coconut water chilled."
    },
    {
      name: "Buttermilk",
      category: "Traditional Indian Drink",
      ingredients: ["Curd", "Water", "Cumin powder", "Salt", "Coriander"],
      instructions: "Blend curd and water. Add cumin, salt and coriander."
    },
    {
      name: "Sweet Lassi",
      category: "Traditional Indian Drink",
      ingredients: ["Curd", "Water", "Sugar", "Cardamom"],
      instructions: "Blend until smooth and creamy."
    }
  ],

  pav: [
    {
      name: "Masala Chaas",
      category: "Traditional Indian Drink",
      ingredients: ["Curd", "Water", "Roasted cumin", "Salt", "Coriander"],
      instructions: "Blend all ingredients and serve chilled."
    },
    {
      name: "Aam Panna",
      category: "Traditional Summer Drink",
      ingredients: ["Raw mango", "Mint", "Sugar", "Roasted cumin"],
      instructions: "Mix prepared mango pulp with the other ingredients and chill."
    },
    {
      name: "Fresh Lemonade",
      category: "Refreshing Cooler",
      ingredients: ["Lemon juice", "Water", "Sugar", "Ice"],
      instructions: "Mix lemon juice, sugar and water."
    }
  ],

  samosa: [
    {
      name: "Masala Chaas",
      category: "Traditional Indian Drink",
      ingredients: ["Curd", "Water", "Cumin", "Salt", "Mint"],
      instructions: "Blend everything together and serve chilled."
    },
    {
      name: "Sweet Lassi",
      category: "Traditional Indian Drink",
      ingredients: ["Curd", "Sugar", "Water", "Cardamom"],
      instructions: "Blend until creamy."
    },
    {
      name: "Jaljeera",
      category: "Indian Refreshing Drink",
      ingredients: ["Cold water", "Jaljeera powder", "Lemon", "Mint"],
      instructions: "Mix and serve chilled."
    }
  ],

  paratha: [
    {
      name: "Mango Lassi",
      category: "Traditional Indian Drink",
      ingredients: ["Mango pulp", "Curd", "Sugar"],
      instructions: "Blend everything until smooth."
    },
    {
      name: "Masala Chaas",
      category: "Traditional Indian Drink",
      ingredients: ["Curd", "Water", "Cumin", "Salt"],
      instructions: "Blend all ingredients and serve chilled."
    },
    {
      name: "Sweet Lassi",
      category: "Traditional Indian Drink",
      ingredients: ["Curd", "Sugar", "Cardamom"],
      instructions: "Blend until creamy."
    }
  ],

  rajma: [
    {
      name: "Masala Chaas",
      category: "Traditional Indian Drink",
      ingredients: ["Curd", "Water", "Cumin", "Mint"],
      instructions: "Blend all ingredients and serve chilled."
    },
    {
      name: "Cucumber Cooler",
      category: "Refreshing Cooler",
      ingredients: ["Cucumber", "Mint", "Lemon", "Water"],
      instructions: "Blend cucumber and mint with lemon juice and water."
    },
    {
      name: "Sweet Lassi",
      category: "Traditional Indian Drink",
      ingredients: ["Curd", "Sugar", "Water"],
      instructions: "Blend until smooth."
    }
  ],

  dal: [
    {
      name: "Masala Chaas",
      category: "Traditional Indian Drink",
      ingredients: ["Curd", "Water", "Cumin", "Coriander"],
      instructions: "Blend all ingredients and serve chilled."
    },
    {
      name: "Sweet Lime Juice",
      category: "Fresh Fruit Juice",
      ingredients: ["Sweet lime", "Water", "Sugar"],
      instructions: "Mix fresh sweet lime juice with water."
    },
    {
      name: "Mint Cooler",
      category: "Refreshing Cooler",
      ingredients: ["Mint", "Lemon juice", "Water", "Sugar"],
      instructions: "Blend mint and lemon juice. Add water and sugar."
    }
  ],

  idli: [
    {
      name: "Coconut Water",
      category: "Natural Refreshment",
      ingredients: ["Fresh coconut water"],
      instructions: "Serve chilled."
    },
    {
      name: "Buttermilk",
      category: "Traditional Indian Drink",
      ingredients: ["Curd", "Water", "Cumin", "Coriander"],
      instructions: "Blend all ingredients and serve chilled."
    },
    {
      name: "Sweet Lime Juice",
      category: "Fresh Fruit Juice",
      ingredients: ["Sweet lime", "Water", "Sugar"],
      instructions: "Prepare fresh juice and serve chilled."
    }
  ],

  gulab: [
    {
      name: "Cold Coffee",
      category: "Coffee",
      ingredients: ["Milk", "Coffee powder", "Sugar", "Ice"],
      instructions: "Blend everything until frothy."
    },
    {
      name: "Rose Milk",
      category: "Traditional Indian Drink",
      ingredients: ["Cold milk", "Rose syrup", "Ice"],
      instructions: "Mix rose syrup with chilled milk."
    },
    {
      name: "Mango Milkshake",
      category: "Milkshake",
      ingredients: ["Mango", "Milk", "Sugar"],
      instructions: "Blend mango and milk until smooth."
    }
  ],

  pizza: [
    {
      name: "Iced Lemon Tea",
      category: "Cold Tea",
      ingredients: ["Brewed tea", "Lemon juice", "Honey", "Ice"],
      instructions: "Cool the tea, add lemon juice and honey."
    },
    {
      name: "Peach Iced Tea",
      category: "Fruit Tea",
      ingredients: ["Brewed tea", "Peach", "Honey", "Ice"],
      instructions: "Mix peach and honey into cooled tea."
    },
    {
      name: "Fresh Lemonade",
      category: "Refreshing Cooler",
      ingredients: ["Lemon juice", "Water", "Sugar"],
      instructions: "Mix everything and serve chilled."
    }
  ],

  default: [
    {
      name: "Fresh Lemonade",
      category: "Refreshing Cooler",
      ingredients: ["Lemon juice", "Water", "Sugar", "Ice"],
      instructions: "Mix everything and serve chilled."
    },
    {
      name: "Fruit Smoothie",
      category: "Fruit Drink",
      ingredients: ["Mixed fruits", "Milk", "Honey"],
      instructions: "Blend everything until smooth."
    },
    {
      name: "Mint Cooler",
      category: "Refreshing Cooler",
      ingredients: ["Mint", "Lemon juice", "Water", "Sugar"],
      instructions: "Blend mint and lemon juice. Add water and sugar."
    }
  ]
};

function findPairing(food) {
  const value = food.toLowerCase().trim();

  if (value.includes("biryani")) return pairings.biryani;

  if (value.includes("chole") || value.includes("bhature")) {
    return pairings.chole;
  }

  if (value.includes("paneer")) return pairings.paneer;

  if (value.includes("dosa")) return pairings.dosa;

  if (value.includes("idli")) return pairings.idli;

  if (value.includes("vada pav") || value.includes("pav")) {
    return pairings.pav;
  }

  if (value.includes("samosa") || value.includes("kachori")) {
    return pairings.samosa;
  }

  if (value.includes("paratha") || value.includes("parantha")) {
    return pairings.paratha;
  }

  if (value.includes("rajma")) return pairings.rajma;

  if (value.includes("dal") || value.includes("daal")) {
    return pairings.dal;
  }

  if (
    value.includes("gulab") ||
    value.includes("jalebi") ||
    value.includes("rasgulla")
  ) {
    return pairings.gulab;
  }

  if (value.includes("pizza")) return pairings.pizza;

  return pairings.default;
}

export default function RandomDrink() {
  const [food, setFood] = useState("");
  const [drinks, setDrinks] = useState([]);
  const [error, setError] = useState("");

  function suggestDrink(e) {
    e.preventDefault();

    if (!food.trim()) {
      setError("Please enter a food name.");
      setDrinks([]);
      return;
    }

    setDrinks(findPairing(food));
    setError("");
  }

  function shuffleDrinks() {
    setDrinks((previous) => {
      const shuffled = [...previous];

      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }

      return shuffled;
    });
  }

  return (
    <main className="container drink-page">
      <section className="drink-hero">
        <h1 className="section-title">Food & Drink Pairing</h1>

        <p className="section-subtitle">
          Enter your favourite food and discover drinks
          that complement your meal.
        </p>

        <form onSubmit={suggestDrink} className="food-form">
          <input
            type="text"
            value={food}
            onChange={(e) => setFood(e.target.value)}
            placeholder="Enter food, e.g. Biryani, Dosa, Samosa..."
            className="food-input"
          />

          <button type="submit" className="btn btn-primary">
            Suggest Drinks
          </button>
        </form>

        {error && <p className="drink-error">{error}</p>}
      </section>

      {drinks.length > 0 && (
        <section className="pairing-section">
          <h2 className="section-title">
            Drinks that go well with {food}
          </h2>

          <div className="drink-grid">
            {drinks.map((drink, index) => (
              <article className="drink-card" key={drink.name}>
                <span className="drink-number">
                  Recommendation {index + 1}
                </span>

                <h2>{drink.name}</h2>

                <p className="drink-category">{drink.category}</p>

                <div className="drink-card-details">
                  <h3>Ingredients</h3>

                  <ul>
                    {drink.ingredients.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>

                  <h3>Preparation</h3>

                  <p>{drink.instructions}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="another-suggestion">
            <button
              className="btn btn-primary"
              onClick={shuffleDrinks}
            >
              Shuffle Recommendations
            </button>
          </div>
        </section>
      )}

      <style>{`
        .drink-page {
          padding-top: 45px;
          padding-bottom: 60px;
        }

        .drink-hero {
          text-align: center;
          padding: 45px 20px;
          background: #f0f5ed;
          border-radius: 18px;
          margin-bottom: 40px;
        }

        .food-form {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
          margin-top: 25px;
        }

        .food-input {
          width: 100%;
          max-width: 430px;
          padding: 14px 18px;
          border: 1px solid #cbd8c5;
          border-radius: 10px;
          font-size: 15px;
          outline: none;
        }

        .food-input:focus {
          border-color: #718d6c;
        }

        .drink-error {
          color: #b33a3a;
          margin-top: 15px;
        }

        .pairing-section {
          margin-bottom: 40px;
        }

        .pairing-section > .section-title {
          text-align: center;
          margin-bottom: 30px;
        }

        .drink-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 22px;
        }

        .drink-card {
          padding: 25px;
          background: white;
          border-radius: 16px;
          box-shadow: 0 5px 20px rgba(0,0,0,0.07);
          border: 1px solid #e5ecdf;
        }

        .drink-number {
          color: #82977c;
          font-size: 12px;
          font-weight: bold;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .drink-card h2 {
          color: #526b50;
          margin: 12px 0 6px;
        }

        .drink-category {
          color: #888;
          margin-bottom: 22px;
        }

        .drink-card-details h3 {
          color: #526b50;
          margin: 18px 0 10px;
        }

        .drink-card-details li {
          margin-bottom: 8px;
          line-height: 1.5;
        }

        .drink-card-details p {
          line-height: 1.7;
        }

        .another-suggestion {
          text-align: center;
          margin-top: 30px;
        }

        @media (max-width: 850px) {
          .drink-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 600px) {
          .drink-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </main>
  );
}