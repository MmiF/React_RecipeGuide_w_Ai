import { useState } from "react";
//
import IngredientList from "./IngredientList.js";

export default function MainBody() {
  const [ingredients, setIngredients] = useState([
    "all the main spices",
    "pasta",
    "ground beef",
    "tomato paste",
  ]);
  const [recipe, setRecipe] = useState("");

  // Get recipe from AI
  async function getApiRes() {
    // try {
    //   const generateRecipe = await generateRecipe2(ingredients);
    //   if (generateRecipe) {
    //     setRecipe(generateRecipe);
    //   }
    //   console.log(recipe);
    // } catch (err) {
    //   setRecipe("could not fetch recipe due to api limits...", err);
    // }
  }

  // passed this function to action property on <form> element
  // function submitFormHandler(formData) {
  //   const data = Object.fromEntries(formData);
  //   console.log(data);
  //   if (data.ingredient.trim().length === 0) {
  //     return alert("Provide some ingredients please...");
  //   }

  //   setIngredients((prev) => [...prev, data.ingredient]);
  // }

  return (
    <section className="overflow-y-auto">
      <form
        // action={submitFormHandler}
        className="flex mt-10 pb-1 flex-col justify-center items-center gap-x-4"
      >
        <div className="flex gap-3">
          <input
            aria-label="Add ingredient"
            type="text"
            name="ingredient"
            id="text"
            placeholder="e.g oregano"
            className="border block bg-white w-40 sm:w-3xs md:w-100 placeholder:text-slate-400 border-slate-300 rounded-sm px-2 py-1 text-xs sm:text-sm lg:text-lg"
          />

          <button className="text-xs sm:text-sm lg:text-lg cursor-pointer text-white bg-slate-900 sm:px-4 py-1 px-2 text-center rounded-sm focus:outline-orange-500 active:text-orange-500 shadow-md active:shadow-none">
            + &nbsp; Add ingredient
          </button>
        </div>
      </form>
      {/* {ingredients.length > 0 && (
        <IngredientList ingredients={ingredients} getApiRes={getApiRes} />
      )} */}
      <p>Recipe: {recipe} </p>
      {/* {<ClaudeRecipe />} */}
    </section>
  );
}
