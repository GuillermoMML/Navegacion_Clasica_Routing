export async function fecthMeal(URL) {
  const response = await fetch(URL);
  if (!response.ok) {
    throw new Error("Network response was not ok");
  }
  const data = await response.json();
  return data.meals;
}

export async function fecthMealById(id) {
  const response = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
  if (!response.ok) {
    throw new Error("Network response was not ok");
  }
  const data = await response.json();
  return data.meals;
}

/* export async function fecthMealByString(mealsCategory) {
  const response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${mealsCategory}`);
  if (!response.ok) {
    throw new Error("Network response was not ok");
  }
  const data = await response.json();
  return data.meals;
} */