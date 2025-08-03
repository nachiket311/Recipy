import { useState } from "react";
import Navbar from "./Components/Navbar";
import Recipy from "./Components/Recipy.jsx";
import axios from "axios";
import FoodLoader from "./Components/FoodLoader.jsx";
import ToastManager from "./Components/ToastManager.jsx";
import { showToast } from "./Components/ToastManager.jsx";

function App() {

  const [ingredients, setIngredients] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [line , setLine] = useState(true)

  const searchRecipes = async (query) => {
    try {
      setLine(false)
      setLoading(true);
      const response = await axios.get("/.netlify/functions/getRecipes", {
      params: { query },
    });
      setRecipes(response.data || []);
      setLoading(false);
    } catch (error) {
      showToast("Error fetching recipes.", "error");
      console.error("Error fetching recipes", error);
    }
  };

  return (
    <>
      <ToastManager />
      <Navbar
        ingredients={ingredients}
        setIngredients={setIngredients}
        searchRecipes={searchRecipes}
      />
      { 
        line || !ingredients ? (
        <div className="sm:h-[92vh] w-full xs:h-[86vh] flex flex-col justify-center items-center bg-gray-600 text-white">
          <FoodLoader width={"w-[100%]"} text={"Please Enter Ingrediants."} />
        </div>
      ) : loading ? (
        <div className="sm:h-[92vh] xs:h-[86vh] w-full flex flex-col justify-center items-center bg-gray-600 text-white">
        <FoodLoader width={"w-[100%]"} text={"Loading Recipies."} />
        </div>
      ) : (
        <Recipy recipes={recipes} />
      )}
    </>
  );
}

export default App;
