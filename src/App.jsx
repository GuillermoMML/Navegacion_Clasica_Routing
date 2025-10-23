
import MenuList from "./components/MenuList";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import NavBar from "./components/NavBar";
import AboutUs from "./components/AboutUs";
import MealItem from "./components/MealItem";
import NotFound from "./components/NotFound";

//Para implementar navegacion entre paginas se puede usar react-router-dom
//https://reactrouter.com/en/main/start/tutorial
//hacemos npm install react-router-dom
//Luego importamos los componentes necesarios y configuramos las rutas
//en este caso es BrOwserRouter, Routes y Route
//Antes de poner las rutas vamos a crear un Navbar para navegar entre las paginas
//Modifico el MenuList para que muestre los elementos en unn grid 

//Ahora agregamos los elementos de navegacion a APP

//1: Englobamos todo en BrowserRouter que se encargara de manejar la navegacion
//2: Ponemos el NavBar para que este siempre visible
//3: Creamos las rutas con Routes
//4: Definimos cada ruta con Route, donde path es la ruta y element es el componente a renderizar
//5: Creo una pagina de aboutUs para que se vea la navegacion
//6: Creo una pagina NotFound utilizando path="*"

//6: Tener en cuenta que href deben coincidir con el NavBar y las rutas definidas
//7: SI queremos que no se recargue la pagina al navegar utilizamos Link en lugar de <a href="">
//8: Ahora vamos a pasar parametros dinamicos a las url
//9: Para ello necesitamos crear un nuevo componente MenuItem para renderizar cada item del menu
//10: Tener en cuenta que cada elemento del json tiene un id unico, podemos usarlo como key en el map 
// y navegar


//RETO, utilizar url dinámicas para la categoría 
function App() {
  return (
    <div >
      <BrowserRouter>

        <NavBar/>
        
        <Routes>
          <Route path="/" element={<h1 style={{textAlign:"center"}}>Bienvenidos a nuestro restaurante</h1>} />
          <Route path="/desserts" element={<MenuList title={"Postres"} url ={"https://www.themealdb.com/api/json/v1/1/filter.php?c=Dessert"}/>} />
          <Route path="/seafood" element={<MenuList title={"Marisco"} url ={"https://www.themealdb.com/api/json/v1/1/filter.php?c=Seafood"}/>} />
          <Route path="/lamb" element={<MenuList title={"Cordero"} url ={"https://www.themealdb.com/api/json/v1/1/filter.php?c=Lamb"}/>} />


          <Route path="/meal/:idMeal" element={ <MealItem/> } />
          <Route path="/aboutus" element={ <AboutUs/> } />
          <Route path="*" element={<NotFound/>}/>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
