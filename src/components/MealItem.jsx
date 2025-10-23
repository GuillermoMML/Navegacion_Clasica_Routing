//Para nosotros coger el valor del parametro de la url dinamica usamos
//la función useParams

//useParams nos devuelve siempre en string
import { useEffect, useState } from "react";
import {useParams } from "react-router-dom";
import YouTube from "react-youtube";
import {getYouTubeVideoId} from '../utils/getYoutubeId'

export default function MealItem() {
  const id = useParams().idMeal;
  const [currentMeal, setCurrentMeal] = useState();
  const [isLoading, setIsLoading] = useState(true);


  /*
  
  Pros

    Simple y directa.

    Compatible incluso si tu proyecto aún no soporta async/await (raro hoy, pero posible).

    No crea funciones asíncronas dentro del useEffect (que React no permite directamente).

  Contras

    Menos legible 

    Más difícil de manejar

  Proceso:

  T0 🟡 React renderiza el componente
  T1 🟡 useEffect() se ejecuta (por montaje)
  T2 🟢 fetch() se lanza → se envía la petición HTTP (no bloquea)
  T3 🟡 useEffect termina
      UI sigue disponible (React muestra "Cargando...")
  ---------------------------- Tiempo pasa... (red, servidor, etc)
  T4 🔵 Respuesta del fetch llega → ejecuta callback del primer .then()
  T5 🔵 response.json() → devuelve otra promesa
  T6 🔵 callback del segundo .then() se programa
  T7 🔵 callback del segundo .then() corre → setCurrentMeal(...)
  T8 🔵 setIsLoading(false)
  T9 🟣 React detecta cambio de estado → re-render con datos
  T10 🟡 Nuevo render muestra la comida

  */

  useEffect(() =>{
    fetchMealId()
  },[id])

  const fetchMealId = () =>{
    setIsLoading(true)
    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
      .then( response => response.json())
      .then(data => {
        setCurrentMeal(data.meals[0])
        setIsLoading(false)
      })

  }


  /*
    Este estilo es recomendado por REACT  
    
    HACE LO MISMO PERO ES MÁS LEGIBLE
  */


/*  useEffect(() => {
    async function getMeal(id) {
      try {
        setIsLoading(true);
        const itemMeal = await fecthMealById(id);
        console.log(itemMeal[0]);
        setCurrentMeal(itemMeal[0]);
      } catch (error) {
        console.error("Error en el la opción de item", error);
      } finally {
        setIsLoading(false);
      }
    }
    getMeal(id);
  }, []);
 */

  if (isLoading) {
    return <h1>Cargando</h1>;
  }
  return (
    <div style={{overflowY:"scroll"}}>
      <h1>{currentMeal.strMeal}</h1>
      <img src={currentMeal.strMealThumb} width={300} />
      <p>Cooking instructions: {currentMeal.strInstructions}</p>
      <div>
        <YouTube
          videoId={getYouTubeVideoId(currentMeal.strYoutube)}
          opts={{ width: "600px", height: "300px", playerVars: { autoplay: 0 } }}
        />
      </div>
    </div>
  );
}
