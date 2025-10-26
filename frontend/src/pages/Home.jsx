
import React, { useEffect, useState } from "react";
import { getAllRecipes } from "../api/api";
import RecipeCard from "../components/RecipeCard";
import SearchBar from "../components/SearchBar";

export default function Home() {
  const [recipes, setRecipes] = useState([]);
  const [displayedRecipes, setDisplayedRecipes] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchRecipes = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getAllRecipes();
      setRecipes(data || []);
      setDisplayedRecipes(data || []);
    } catch (err) {
      setError(err.message || "Failed to load recipes.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecipes();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) {
      setDisplayedRecipes(recipes);
      return;
    }

    const searchQuery = query.toLowerCase();
    const filtered = recipes.filter(recipe =>
      recipe.title?.toLowerCase().includes(searchQuery) ||
      recipe.description?.toLowerCase().includes(searchQuery) ||
      recipe.cuisine?.toLowerCase().includes(searchQuery) ||
      recipe.tags?.some(tag => tag.toLowerCase().includes(searchQuery))
    );
    setDisplayedRecipes(filtered);
  };

  const clearSearch = () => {
    setQuery("");
    setDisplayedRecipes(recipes);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 to-amber-50">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-orange-500 border-t-transparent mb-4"></div>
          <p className="text-lg text-gray-600 font-medium">Loading recipes...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      <div className="max-w-7xl mx-auto py-10 px-4">
        {/* Search Section */}
        <div className="mb-8">
          <SearchBar 
            query={query} 
            setQuery={setQuery} 
            onSearch={handleSearch} 
            onClear={clearSearch} 
          />
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 rounded-lg mb-6 max-w-2xl mx-auto">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              {error}
            </div>
          </div>
        )}

        {/* Results Count */}
        {query && (
          <div className="mb-4 text-center">
            <p className="text-gray-600">
              Found <span className="font-semibold text-orange-600">{displayedRecipes.length}</span> recipe{displayedRecipes.length !== 1 ? 's' : ''} for "{query}"
            </p>
          </div>
        )}

        {/* Recipes Grid */}
        {displayedRecipes.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-xl p-12 text-center max-w-2xl mx-auto">
            <div className="text-8xl mb-6">
              {query ? "🔍" : "🍽️"}
            </div>
            <h3 className="text-3xl font-bold text-gray-800 mb-3">
              {query ? "No recipes found" : "No recipes available"}
            </h3>
            <p className="text-gray-600 mb-8 text-lg">
              {query 
                ? `Try searching for something else or clear your search.`
                : "Be the first to share a recipe!"
              }
            </p>
            {query && (
              <button
                onClick={clearSearch}
                className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold py-3 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all"
              >
                Clear Search
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedRecipes.map((recipe) => (
              <RecipeCard key={recipe._id} recipe={recipe} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}