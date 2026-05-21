const RecipeDetails = ({ recipe, close }) => {
  if (!recipe) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex justify-center items-center p-4 z-50">

      <div className="glass p-6 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-auto">

        <img
          src={recipe.image}
          alt={recipe.name}
          className="rounded-2xl w-full h-64 object-cover"
        />

        <h2 className="text-3xl font-bold mt-4">
          {recipe.name}
        </h2>

        <div className="flex gap-4 mt-3 flex-wrap">
          <span>⭐ {recipe.rating}</span>
          <span>🔥 {recipe.caloriesPerServing} cal</span>
          <span>⏱ {recipe.cookTimeMinutes} mins</span>
        </div>

        <h3 className="text-2xl font-bold mt-6">
          Ingredients
        </h3>

        <ul className="list-disc ml-6">
          {recipe.ingredients.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>

        <h3 className="text-2xl font-bold mt-6">
          Instructions
        </h3>

        <ol className="list-decimal ml-6">
          {recipe.instructions.map((step, index) => (
            <li key={index}>{step}</li>
          ))}
        </ol>

        <button
          onClick={close}
          className="mt-6 bg-red-500 px-5 py-2 rounded-full"
        >
          Close
        </button>

      </div>
    </div>
  );
};

export default RecipeDetails;