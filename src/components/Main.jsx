import { useState } from "react";

export default function Main() {
  const [ingredients, setIngredients] = useState([
    "Chicken",
    "Oregano",
    "Tomatoes",
  ]);
  let [isImportant, setIsImportant] = useState("Hello");

  function handleClick() {
    setIsImportant("Definitely");
  }

  const ingredeintsListItem = ingredients.map((item) => {
    return (
      <li key={item} className="font-bold p-1">
        {item}
      </li>
    );
  });

  function submitFormHandler(e) {
    e.preventDefault();

    const formEl = e.currentTarget;
    const formData = new FormData(formEl);
    console.log(formData);
    const newIngredient = formData.get("ingredient");
    console.log(newIngredient);

    setIngredients((prevItem) => [...prevItem, newIngredient]);
    formEl.reset();
    formEl.focus();

    console.log(ingredients);
  }

  return (
    <section className="p-1 h-70 overflow-auto">
      <form
        onSubmit={submitFormHandler}
        className="flex mt-10 pb-1 justify-center items-center gap-x-4"
      >
        <div className="">
          <input
            aria-label="Add ingredient"
            type="text"
            name="ingredient"
            id="text"
            placeholder="e.g oregano"
            className="border block bg-white md:w-100 placeholder:text-slate-400 border-slate-300 rounded-sm px-2 py-1"
          />
        </div>

        <div className="">
          <button
            onClick={handleClick}
            className="text-sm cursor-pointer text-white bg-slate-900 sm:px-4 py-1.5 px-2 text-center rounded-sm focus:outline-orange-500 active:text-slate-400 transition-colors"
          >
            {isImportant}
          </button>
        </div>
      </form>
      <ul className="p-2 w-125 mx-auto">{ingredeintsListItem}</ul>
    </section>
  );
}
