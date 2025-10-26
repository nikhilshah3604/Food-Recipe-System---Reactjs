
import React, { useEffect, useState } from "react";
import RecipeCard from "../components/RecipeCard";
import { getFavorites } from "../api/api";
import { useAuth } from "../../context/AuthContext";
import { Link } from "react-router-dom";

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        setLoading(true);
        
        if (isAuthenticated) {
          // Try to fetch from backend
          const data = await getFavorites();
          setFavorites(data || []);
        } else {
          // Fallback to localStorage for non-authenticated users
          const storedFavs = JSON.parse(localStorage.getItem("favorites")) || [];
          setFavorites(storedFavs);
        }
      } catch (err) {
        // If backend fails, try localStorage
        const storedFavs = JSON.parse(localStorage.getItem("favorites")) || [];
        setFavorites(storedFavs);
        
        if (storedFavs.length === 0) {
          setError("Failed to load favorites");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchFavorites();
  }, [isAuthenticated]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 to-amber-50">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-orange-500 border-t-transparent mb-4"></div>
          <p className="text-lg text-gray-600 font-medium">Loading favorites...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block p-4 bg-gradient-to-br from-red-500 to-pink-500 rounded-2xl shadow-xl mb-4">
            <svg className="w-16 h-16 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
            </svg>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-3">
            My Favorite Recipes
          </h1>
          <p className="text-xl text-gray-600">
            {favorites.length > 0 
              ? `${favorites.length} recipe${favorites.length !== 1 ? 's' : ''} saved`
              : "No favorites yet"
            }
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 rounded-lg mb-6 max-w-2xl mx-auto">
            {error}
          </div>
        )}

        {/* Favorites Grid */}
        {favorites.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {favorites.map((recipe) => (
              <RecipeCard key={recipe._id} recipe={recipe} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-xl p-12 text-center max-w-2xl mx-auto">
            <div className="text-8xl mb-6">💔</div>
            <h3 className="text-3xl font-bold text-gray-800 mb-3">No Favorites Yet</h3>
            <p className="text-gray-600 mb-8 text-lg">
              Start exploring recipes and save your favorites by clicking the heart icon!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/allrecipe"
                className="inline-block bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold py-3 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all"
              >
                Browse All Recipes
              </Link>
              <Link
                to="/categories"
                className="inline-block bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white font-bold py-3 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all"
              >
                Explore Categories
              </Link>
            </div>
          </div>
        )}

        {/* Pro Tip */}
        {favorites.length > 0 && (
          <div className="mt-12 bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-6 max-w-2xl mx-auto border-2 border-purple-200">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <svg className="w-8 h-8 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <h4 className="font-bold text-purple-900 mb-2">💡 Pro Tip</h4>
                <p className="text-purple-800 text-sm">
                  {isAuthenticated 
                    ? "Your favorites are synced across all your devices!"
                    : "Sign in to sync your favorites across all devices and never lose them!"
                  }
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Favorites;