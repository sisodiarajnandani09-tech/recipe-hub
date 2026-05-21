import { FaStar } from "react-icons/fa";

const RecipeCard = ({ recipe, onView }) => {
  return (
    <div className="glass rounded-3xl overflow-hidden hover:scale-105 transition duration-300 shadow-xl">

      <img
        src={recipe.image}
        alt={recipe.name}
        className="h-52 w-full object-cover"
      />

      <div className="p-4">

        <h2 className="text-2xl font-bold">
          {recipe.name}
        </h2>

        <p className="opacity-70">
          {recipe.mealType?.[0]}
        </p>

        <div className="flex items-center gap-2 mt-2">
          <FaStar className="text-yellow-400" />
          {recipe.rating}
        </div>

        <p className="mt-2">
          {recipe.cuisine}
        </p>

        <button
          onClick={() => onView(recipe)}
          className="mt-4 w-full bg-orange-500 hover:bg-orange-600 py-2 rounded-full"
        >
          View Recipe
        </button>

      </div>
    </div>
  );
};

export default RecipeCard;