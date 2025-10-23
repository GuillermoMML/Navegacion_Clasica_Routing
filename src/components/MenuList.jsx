import { useEffect, useState } from "react";
import { fecthMeal } from "../api/api";
import MenuItem from "./MenuItem";
import { Commet } from "react-loading-indicators";
import { Link } from "react-router-dom";

export default function MenuList({ title, url }) {
  const [isLoadingDesserts, setIsLoadingDesserts] = useState(true);
  const [meals, setMeals] = useState([]);
  
  useEffect(() => {

    async function getMeals() {
      try {
        setIsLoadingDesserts(true);
        const dataMeal = await fecthMeal(url);
        const limitedMeals = dataMeal.slice(0, 20); // Limitar a 10 elementos
        setMeals(limitedMeals);
      } catch (error) {
        console.error("Error fetching desserts:", error);
      } finally {
        setIsLoadingDesserts(false);
      }
    }
    getMeals();
  }, [url]);

  if (isLoadingDesserts) {
    return (
      <div
        style={{
          width: "100",
          display: "flex",
          justifyContent: "center",
          height: "100vh",
          alignItems: "center",
        }}
      >
        <Commet color="#32cdcdff" size="medium" text="" textColor="" />
      </div>
    );
  }
  return (
    <section
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        margin: "20px",
      }}
    >
      <h2>{title}</h2>
      <ul
        style={{
          listStyleType: "none",
          padding: 0,
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "10px",
        }}
      >
        {meals.map((item) => (
          <Link key = {item.idMeal} to={`/meal/${item.idMeal}`} style={{textDecoration:"none", color:"inherit"}} >
            <MenuItem
              name={item.strMeal}
              img={item.strMealThumb}
              price={"20$"}
            />
          </Link>
        ))}
      </ul>
    </section>
  );
}
