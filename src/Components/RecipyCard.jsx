import React from "react";

function RecipyCard({
  rec,
  fetchRecipeDetails,
  setMissedIngredients,
  setTitle,
  setUrl,
}) {
  return (
    <div className="h-max w-52 bg-gray-700 rounded relative overflow-y-auto no-scrollbar">
      <div className="w-full px-3 flex-col text-white ">
        <div className="w-full py-3 rounded">
          <img src={rec.image} className="rounded" />
        </div>
        <p>Title: {rec.title}</p>
        <p>MissedIngredients:</p>
        
        {Array.isArray(rec.missedIngredients) &&
        rec.missedIngredients.length > 0 ? (
          rec.missedIngredients.map((mi, i) => <li key={i}>{mi.name}</li>)
        ) : (
          <li className="italic text-sm text-gray-400">
            No missed ingredients
          </li>
        )}

        <button
          className="mt-2 mb-2 p-2 border border-green-500 text-green-500 rounded 
             bg-transparent 
             hover:bg-green-500 hover:text-white 
             focus:bg-green-500 focus:text-white
             focus:outline-none focus:ring-4 focus:ring-green-400/50 
             transition-all duration-500 ease-in-out"
          onClick={(e) => {
            fetchRecipeDetails(rec.id, rec.title, rec.image);
            setMissedIngredients(rec.missedIngredients || []);
            setTitle(rec.title || "");
            setUrl(rec.image || null);
            e.currentTarget.blur();
          }}
        >
          View Instructions
        </button>
      </div>
    </div>
  );
}

export default RecipyCard;
