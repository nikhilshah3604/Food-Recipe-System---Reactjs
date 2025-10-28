import React, { useEffect, useState, useMemo, useCallback } from "react"; // Added useCallback
import RecipeCard from "../components/RecipeCard";
import SearchBar from "../components/SearchBar"; // Import YOUR SearchBar component
import { getAllRecipes } from "../api/api";

export default function AllRecipes() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState(""); // Renamed from searchTerm to match your SearchBar 'query' prop

  // Fetches all recipes from the API
  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        setLoading(true);
        const data = await getAllRecipes();
        // Ensure data is an array, even if API returns null/undefined
        setRecipes(Array.isArray(data) ? data : []);
      } catch (err) {
        // More robust error message extraction
        setError(err.response?.data?.message || err.message || "Failed to load recipes");
      } finally {
        setLoading(false);
      }
    };
    fetchRecipes();
  }, []); // Empty dependency array means this runs once on mount

  // Memoized filtered recipes based on search query
  const filteredRecipes = useMemo(() => {
    if (!searchQuery) {
      return recipes; // If no search query, return all recipes
    }

    const lowercasedSearchQuery = searchQuery.toLowerCase();
    return recipes.filter(recipe => {
      // Check for matches in title, description, and assumed 'tags' or 'cuisine' properties
      const titleMatches = recipe.title?.toLowerCase().includes(lowercasedSearchQuery);
      const descriptionMatches = recipe.description?.toLowerCase().includes(lowercasedSearchQuery);
      
      // Assuming you might have 'cuisine' and 'tags' fields on your recipe objects
      const cuisineMatches = recipe.cuisine?.toLowerCase().includes(lowercasedSearchQuery);
      const tagsMatches = Array.isArray(recipe.tags) 
        ? recipe.tags.some(tag => tag.toLowerCase().includes(lowercasedSearchQuery))
        : false;

      return titleMatches || descriptionMatches || cuisineMatches || tagsMatches;
    });
  }, [recipes, searchQuery]); // Re-calculate only when recipes or searchQuery changes

  // Handler for search form submission (e.g., pressing Enter)
  // This will primarily prevent page reload, as filtering happens on 'searchQuery' change.
  const handleSearchSubmit = useCallback((e) => {
    e.preventDefault();
    console.log("Search submitted:", searchQuery);
    // If you had a backend search, you might trigger it here.
    // For client-side, the filtering is already active via useMemo.
  }, [searchQuery]);

  // Handler for clearing the search
  const handleClearSearch = useCallback(() => {
    setSearchQuery("");
  }, []);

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
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-block p-4 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl shadow-xl mb-4">
            <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-3">
            All Recipes
          </h1>
          <p className="text-xl text-gray-600">
            Discover {filteredRecipes.length} delicious recipe{filteredRecipes.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Search Bar Integration - using YOUR component props */}
        <SearchBar
          query={searchQuery}
          setQuery={setSearchQuery} // Passes the state setter directly
          onSearch={handleSearchSubmit}
          onClear={handleClearSearch}
        />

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

        {/* Recipes Grid */}
        {!error && filteredRecipes.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-xl p-12 text-center max-w-2xl mx-auto">
            <div className="text-8xl mb-6">🔍</div>
            <h3 className="text-3xl font-bold text-gray-800 mb-3">No Recipes Found</h3>
            <p className="text-gray-600 mb-8 text-lg">
              {searchQuery
                ? `No recipes match your search for "${searchQuery}". Try a different keyword!`
                : "No recipes have been added yet. Be the first to share one!"}
            </p>
            {searchQuery && (
              <button
                onClick={handleClearSearch} // Use the dedicated clear handler
                className="bg-orange-100 text-orange-700 hover:bg-orange-200 px-6 py-3 rounded-lg transition-colors duration-200 font-semibold"
              >
                Clear Search
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRecipes.map((recipe) => (
              <RecipeCard key={recipe._id} recipe={recipe} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}