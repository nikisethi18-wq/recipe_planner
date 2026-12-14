const STORAGE_KEY = "apiRecipes";

function loadRecipes() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

export const apiRecipes = new Map(
  loadRecipes().map(recipe => [String(recipe.id), recipe])
);

export function saveApiRecipe(recipe) {
  apiRecipes.set(String(recipe.id), recipe);

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(Array.from(apiRecipes.values()))
  );
}

export function getApiRecipe(id) {
  return apiRecipes.get(String(id));
}

export function getAllApiRecipes() {
  return Array.from(apiRecipes.values());
}