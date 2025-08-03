import React from "react";

function Navbar({ ingredients, setIngredients, searchRecipes }) {
  return (
    <div className="h-max py-2 w-full bg-gray-700 text-white flex sm:space-y-0 xs:space-y-3 sm:flex-row xs:flex-col items-center sm:justify-between pl-5 font-bold">
      <span>Nac's Recipes</span>
      <div className="h-full w-max font-normal flex items-center gap-3 justify-end pr-5">
        <input
          type="text"
          placeholder="Enter ingredients (comma separated)"
          value={ingredients}
          onChange={(e) => setIngredients(e.target.value)}
          className="border p-2 border-gray-500 bg-transparent text-white"
        />
        <button
          onClick={(e) => {
            searchRecipes(ingredients);
            e.currentTarget.blur(); // removes focus after click
          }}
          className="ml-2 p-2 border border-green-500 text-green-500 rounded 
             bg-transparent 
             hover:bg-green-500 hover:text-white 
             focus:bg-green-500 focus:text-white
             focus:outline-none focus:ring-4 focus:ring-green-400/50 
             transition-all duration-500 ease-in-out"
        >
          Search
        </button>
      </div>
    </div>
  );
}

export default Navbar;
