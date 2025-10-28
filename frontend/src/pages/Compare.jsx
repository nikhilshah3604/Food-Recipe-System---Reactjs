import React, { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";

const Compare = () => {
  const [compareList, setCompareList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Helper function to get the ingredient name, handling string or object format
  const getIngredientName = useCallback((ingredient) => {
    if (typeof ingredient === 'string') {
      return ingredient.trim();
    }
    // Assuming ingredient is an object with a 'name' or 'text' property
    if (typeof ingredient === 'object' && ingredient !== null) {
      return (ingredient.name || ingredient.text || '').trim();
    }
    return ''; // Return empty string for invalid ingredient format
  }, []);

  // Load compare list from localStorage
  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("compareList")) || [];
      const validatedStored = stored.filter(item => item && item._id && item.title);
      setCompareList(validatedStored);
    } catch (e) {
      console.error("Failed to parse compareList from localStorage:", e);
      setError("Failed to load comparison data. It might be corrupted.");
      setCompareList([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // Memoized function to update localStorage
  const updateLocalStorage = useCallback((list) => {
    try {
      localStorage.setItem("compareList", JSON.stringify(list));
    } catch (e) {
      console.error("Failed to save compareList to localStorage:", e);
    }
  }, []);

  // Remove item from compare list
  const removeFromCompare = (id) => {
    const updated = compareList.filter((item) => item._id !== id);
    setCompareList(updated);
    updateLocalStorage(updated);
  };

  // Find common ingredients between all recipes (memoized for performance)
  const findCommonIngredients = useCallback(() => {
    if (compareList.length < 2) return [];

    const allIngredientsLists = compareList.map((r) => {
      let currentRecipeIngredients = [];

      if (Array.isArray(r.ingredients)) {
        // If it's an array, map each item to its name
        currentRecipeIngredients = r.ingredients.map(getIngredientName).filter(Boolean);
      } else if (typeof r.ingredients === "string") {
        // If it's a string, split and trim
        currentRecipeIngredients = r.ingredients
          .split(",")
          .map((i) => i.trim())
          .filter(Boolean);
      }
      // Convert all ingredient names to lowercase for comparison
      return currentRecipeIngredients.map(i => i.toLowerCase());
    });

    if (allIngredientsLists.some(list => list.length === 0)) {
        return []; // If any recipe has no ingredients, there can be no common ones
    }

    const common = allIngredientsLists.reduce((accumulator, currentList) => {
      return accumulator.filter(ingredient => currentList.includes(ingredient));
    });

    return [...new Set(common)]; // Ensure unique common ingredients
  }, [compareList, getIngredientName]); // Added getIngredientName to deps

  const commonIngredients = findCommonIngredients();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-gray-600">Loading comparison...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center">
        <h2 className="text-2xl font-bold text-red-600 mb-4">Error</h2>
        <p className="text-gray-700 mb-4">{error}</p>
        <button
          onClick={() => {
            localStorage.removeItem("compareList");
            setCompareList([]);
            setError(null);
            setLoading(false);
          }}
          className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg transition-all"
        >
          Clear Stored Data & Try Again
        </button>
      </div>
    );
  }

  if (compareList.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center">
        <h2 className="text-2xl font-bold text-gray-700 mb-4">
          No Recipes to Compare
        </h2>
        <p className="text-gray-600 mb-6">
          Add some recipes to your comparison list from the home page!
        </p>
        <Link
          to="/"
          className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg transition-all">
          Browse Recipes
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-6">
      <h1 className="text-3xl font-bold text-center text-orange-600 mb-8">
        🍽️ Compare Recipes
      </h1>

      {/* Common Ingredients Section */}
      {commonIngredients.length > 0 && (
        <div className="bg-green-50 border border-green-300 rounded-lg p-4 mb-8 max-w-3xl mx-auto shadow">
          <h3 className="text-lg font-semibold text-green-700 mb-2">
            🥬 Common Ingredients Found:
          </h3>
          <div className="flex flex-wrap gap-2">
            {commonIngredients.map((ing, idx) => (
              <span
                key={idx}
                className="bg-green-200 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                {ing}
              </span>
            ))}
          </div>
        </div>
      )}
      {compareList.length >= 2 && commonIngredients.length === 0 && (
        <div className="bg-blue-50 border border-blue-300 rounded-lg p-4 mb-8 max-w-3xl mx-auto shadow text-center">
          <p className="text-blue-700">No common ingredients found among the selected recipes.</p>
        </div>
      )}


      {/* Comparison Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {compareList.map((recipe) => {
          // Robust handling of ingredients for display: ensures it's an array of strings (names)
          const ingredientsArrayForDisplay = Array.isArray(recipe.ingredients)
            ? recipe.ingredients.map(getIngredientName).filter(Boolean)
            : typeof recipe.ingredients === "string" && recipe.ingredients
            ? recipe.ingredients.split(",").map((i) => i.trim()).filter(Boolean)
            : [];

          return (
            <div
              key={recipe._id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200 hover:shadow-2xl transition-all flex flex-col">
              {/* Image */}
              <img
                src={recipe.photoUrl || recipe.photo || "/placeholder.jpg"}
                alt={recipe.title || "Recipe Image"}
                className="w-full h-48 object-cover"
                onError={(e) => { e.target.onerror = null; e.target.src = "/placeholder.jpg"; }}
              />

              <div className="p-6 flex flex-col flex-grow">
                {/* Highlighted Recipe Name */}
                <h2 className="text-xl font-bold text-orange-600 mb-2 truncate" title={recipe.title}>
                  {recipe.title || "Untitled Recipe"}
                </h2>

                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {recipe.description || "No description available."}
                </p>

                <div className="mb-4 flex-grow">
                  <h4 className="text-md font-semibold text-gray-800 mb-2">
                    Ingredients:
                  </h4>
                  <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700 max-h-40 overflow-y-auto custom-scrollbar">
                    {ingredientsArrayForDisplay.length > 0 ? (
                      ingredientsArrayForDisplay.map((ing, i) => {
                        const isCommon = commonIngredients.includes(
                          ing.toLowerCase()
                        );
                        return (
                          <li
                            key={i}
                            className={
                              isCommon
                                ? "bg-yellow-100 text-yellow-800 font-semibold px-2 py-1 rounded-md inline-block mr-1 mb-1"
                                : "inline-block mr-1 mb-1"
                            }>
                            {ing}
                          </li>
                        );
                      })
                    ) : (
                      <li className="text-gray-500">No ingredients listed.</li>
                    )}
                  </ul>
                </div>

                <div className="flex justify-between items-center mt-auto pt-4 border-t border-gray-100">
                  <button
                    onClick={() => removeFromCompare(recipe._id)}
                    className="text-red-500 hover:text-red-700 font-semibold text-sm transition-colors duration-200">
                    Remove
                  </button>

                  <Link
                    to={`/recipe/${recipe._id}`}
                    className="text-orange-500 font-semibold hover:underline text-sm transition-colors duration-200">
                    View Full Recipe
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Clear All Button */}
      <div className="text-center mt-10">
        <button
          onClick={() => {
            setCompareList([]);
            updateLocalStorage([]);
          }}
          className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg transition-all shadow-md hover:shadow-lg">
          Clear All Comparisons
        </button>
      </div>
    </div>
  );
};

export default Compare;