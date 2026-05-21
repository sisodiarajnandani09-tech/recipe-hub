import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import RecipeCard from "../components/RecipeCard";
import RecipeDetails from "../components/RecipeDetails";

const Home = () => {

  const [recipes, setRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const [search, setSearch] = useState("");

  const [darkMode, setDarkMode] = useState(false);

  const [skip, setSkip] = useState(0);

  const loadRecipes = async () => {

    const res = await fetch(
      `https://dummyjson.com/recipes?limit=6&skip=${skip}`
    );

    const data = await res.json();

    setRecipes((prev) => [
      ...prev,
      ...data.recipes,
    ]);
  };

  useEffect(() => {
    loadRecipes();
  }, [skip]);

  const filteredRecipes = recipes.filter((recipe) =>
    recipe.name
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className={
      darkMode
        ? "dark bg-black text-white min-h-screen"
        : "bg-linear-to-br from-orange-100 to-pink-100 min-h-screen"
    }>

      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        search={search}
        setSearch={setSearch}
      />

      <div className="container mx-auto px-4 py-10">

        <div className="text-center mb-10">

          <h1 className="text-5xl font-bold">
            Discover Delicious Recipes 🍕
          </h1>

          <p className="mt-4 opacity-70">
            Explore recipes from around the world
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {filteredRecipes.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              onView={setSelectedRecipe}
            />
          ))}

        </div>

        <div className="flex justify-center mt-10">

          <button
            onClick={() => setSkip(skip + 6)}
            className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-full text-white"
          >
            Load More
          </button>

        </div>

      </div>

      <RecipeDetails
        recipe={selectedRecipe}
        close={() => setSelectedRecipe(null)}
      />

    </div>
  );
};

export default Home;