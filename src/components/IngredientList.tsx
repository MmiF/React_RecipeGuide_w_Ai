function IngredientList() {
  // Render list items to UI

  // const ingredientsListItem = props.ingredients.map((item) => {
  //   return (
  //     <li
  //       key={item}
  //       className="text-slate-500 text-sm md:text-lg py-0.5 ml-4 list-disc capitalize"
  //     >
  //       {item}
  //     </li>
  //   );
  // });

  // check if arr length is greater than 1 or smaller than 1

  // function fixPluralOrSingle(arr, singleForm, pluralForm) {
  //   if (arr.length > 1) {
  //     return `${pluralForm}`;
  //   } else {
  //     return `${singleForm}`;
  //   }
  // }

  return (
    <article className="flex flex-col justify-between gap-5 h-120 mt-1 w-70 mx-auto sm:w-101 md:w-138 lg:w-146">
      <ul className="">
        <h2 className="font-bold text-md md:text-xl capitalize mt-1 mb-3">
          {/* {fixPluralOrSingle(props.ingredients, "ingredient", "ingredients")} on */}
          hand:
        </h2>
        {/* {ingredientsListItem} */}
      </ul>
      {/* {props.ingredients.length > 3 ? ( */}
      <div className="bg-[#f0efeb] rounded-xl p-4 shadow-lg mb-6">
        <h3 className="text-lg font-bold">Ready for a recipe?</h3>
        <button
          // onClick={props.getApiRes}
          className="block ml-auto bg-orange-300 rounded-sm py-1 px-2 cursor-pointer shadow-md active:shadow-none"
        >
          Get a recipe
        </button>
        <p className="text-slate-500">
          Generate a recipe from your list of ingredients.
        </p>
      </div>
      {/* ) : null} */}
    </article>
  );
}

export default IngredientList;
