import React, { useState } from "react";
import axios from "axios";
import RecipyCard from "./RecipyCard";
import FoodLoader from "./FoodLoader";
import { showToast } from "./ToastManager.jsx";

const Recipy = ({ recipes }) => {

  const [title, setTitle] = useState("");
  const [url, setUrl] = useState(null);
  const [missedIngredients, setMissedIngredients] = useState([]);
  const [instruction, setInstruction] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchRecipeDetails = async (id) => {
    try {
      setLoading(true);
      const response = await axios.get("/.netlify/functions/getRecipeDetails", {
        params: { id },
      });
      setInstruction(response.data.instructions);
      setLoading(false);
    } catch (error) {
      showToast("Error fetching recipes details.", "error");
      console.error("Error fetching recipe details:", error);
    }
  };

  return (
    <div className="w-full sm:h-[92vh] xs:h-[86vh] flex sm:flex-row xs:flex-col">
      <div className="sm:w-[50vw] xs:w-full sm:h-[92vh] xs:h-[86vh] bg-gray-600 pb-7 flex flex-wrap justify-center items-start gap-5 pl-7 pt-7 m-auto overflow-y-auto no-scrollbar">
        {Array.isArray(recipes) && recipes.length > 0
          ? recipes.map((rec, index) => (
              <RecipyCard
                rec={rec}
                key={index}
                fetchRecipeDetails={fetchRecipeDetails}
                setTitle={setTitle}
                setUrl={setUrl}
                setMissedIngredients={setMissedIngredients}
              />
            ))
          : showToast("No Recipy Found.", "error")}
      </div>
      {instruction ? (
        loading ? (
          <div className="sm:w-[50vw] xs:w-full">
            <FoodLoader
              width={"sm:w-[50vw] xs:w-full"}
              text={"Loading Instruction."}
            />
          </div>
        ) : (
          <div className="sm:w-[50vw] xs:w-full sm:h-[92vh] xs:h-[86vh] bg-gray-500 text-white flex flex-col items-center pt-10 gap-5 pb-5 overflow-y-auto no-scrollbar">
            <h2 className="font-bold sm:text-3xl xs:text-xl text-center">
              {title}
            </h2>
            <div className="sm:w-[30vw] xs:w-full h-[35vh] xs:flex xs:justify-center xs:items-center">
              {url ? (
                <img
                  src={url}
                  className="sm:w-[30vw] xs:w-[80%] h-[35vh] rounded"
                />
              ) : null}
            </div>
            {missedIngredients.length > 0 && (
              <div className="flex-col gap-3 sm:w-[30vw] xs:w-[80%]">
                <h3 className="font-semibold text-2xl">Missed Ingredients:</h3>
                <div>
                  {missedIngredients.map((ing, i) => (
                    <li className="text-xl" key={i}>
                      {ing.name}
                    </li>
                  ))}
                </div>
              </div>
            )}
            {instruction?.length > 0 && (
              <div className="flex-col gap-3 sm:w-[30vw] xs:w-[80%]">
                <h3 className="font-semibold text-2xl">Instruction:</h3>
                <div
                  className="text-white text-xl"
                  dangerouslySetInnerHTML={{ __html: instruction }}
                />
              </div>
            )}
          </div>
        )
      ) : (
        <div className="sm:h-[92vh] xs:h-[86vh] sm:w-[50vw] xs:w-full bg-gray-500 flex justify-center items-center">
          <FoodLoader
            width={"w-[50%]"}
            text={"Please Select Dish of your Desire."}
          />
        </div>
      )}
    </div>
  );
};

export default Recipy;