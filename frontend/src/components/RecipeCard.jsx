import React, { useRef, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getImageUrl, addToFavorites, removeFromFavorites } from "../api/api";
import { useAuth } from "../../context/AuthContext";

const RecipeCard = ({ recipe }) => {
  const cardRef = useRef(null);
  const { isAuthenticated } = useAuth();
  const [isFavorite, setIsFavorite] = useState(false);
  const [favoriteLoading, setFavoriteLoading] = useState(false);

  // Animate card appearance
  useEffect(() => {
    if (cardRef.current) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.style.opacity = "1";
              entry.target.style.transform = "translateY(0)";
            }
          });
        },
        { threshold: 0.1 }
      );

      cardRef.current.style.opacity = "0";
      cardRef.current.style.transform = "translateY(20px)";
      cardRef.current.style.transition = "all 0.6s ease-out";

      observer.observe(cardRef.current);
      return () => observer.disconnect();
    }
  }, []);

  // Check favorite from localStorage
  useEffect(() => {
    if (recipe && recipe._id) {
      const storedFavs = JSON.parse(localStorage.getItem("favorites")) || [];
      setIsFavorite(storedFavs.some((fav) => fav._id === recipe._id));
    }
  }, [recipe]);

  // Toggle Favorite
  const handleFavoriteToggle = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      const storedFavs = JSON.parse(localStorage.getItem("favorites")) || [];
      if (isFavorite) {
        const updated = storedFavs.filter((fav) => fav._id !== recipe._id);
        localStorage.setItem("favorites", JSON.stringify(updated));
        setIsFavorite(false);
      } else {
        storedFavs.push(recipe);
        localStorage.setItem("favorites", JSON.stringify(storedFavs));
        setIsFavorite(true);
      }
      return;
    }

    try {
      setFavoriteLoading(true);
      if (isFavorite) {
        await removeFromFavorites(recipe._id);
        setIsFavorite(false);
      } else {
        await addToFavorites(recipe._id);
        setIsFavorite(true);
      }
    } catch (error) {
      console.error("Error toggling favorite:", error);
    } finally {
      setFavoriteLoading(false);
    }
  };

  // 🟡 Add recipe to Compare list
  const handleCompare = (e) => {
    e.preventDefault();
    e.stopPropagation();

    const existing = JSON.parse(localStorage.getItem("compareList")) || [];

    // Check if same food name already exists
    const alreadyAdded = existing.some(
      (r) => r.title.trim().toLowerCase() === recipe.title.trim().toLowerCase()
    );

    if (alreadyAdded) {
      alert("This food is already in your compare list!");
      return;
    }

    const updated = [...existing, recipe];
    localStorage.setItem("compareList", JSON.stringify(updated));
    alert("Recipe added to compare list!");
  };

  if (!recipe) return null;

  const photoUrl = getImageUrl(recipe.photo || recipe.photoUrl);

  return (
    <div
      ref={cardRef}
      className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden flex flex-col h-full border border-gray-100 transform hover:-translate-y-2"
    >
      {/* Favorite Button */}
      <button
        onClick={handleFavoriteToggle}
        disabled={favoriteLoading}
        className="absolute top-4 left-4 z-10 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:scale-110 transition-transform disabled:opacity-50"
        aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
      >
        {favoriteLoading ? (
          <svg
            className="w-6 h-6 text-gray-400 animate-spin"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 
3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
        ) : (
          <svg
            className={`w-6 h-6 transition-colors ${
              isFavorite ? "text-red-500 fill-current" : "text-gray-400"
            }`}
            fill={isFavorite ? "currentColor" : "none"}
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4.318 6.318a4.5 4.5 0 
0 0 0 6.364L12 20.364l7.682-7.682a4.5 
4.5 0 0 0-6.364-6.364L12 7.636l-1.318-
1.318a4.5 4.5 0 0 0-6.364 0z"
            />
          </svg>
        )}
      </button>

      {/* Compare Button */}
      <button
        onClick={handleCompare}
        className="absolute top-4 right-4 z-10 px-3 py-1.5 bg-yellow-500 hover:bg-yellow-600 text-white text-sm rounded-full shadow-md transition-all duration-200"
      >
        Compare
      </button>

      {/* Image */}
      <Link to={`/recipe/${recipe._id}`} className="block">
        <div className="relative h-56 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
          {photoUrl ? (
            <img
              src={photoUrl}
              alt={recipe.title || "Recipe"}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              onError={(e) => (e.target.style.display = "none")}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <svg
                className="w-20 h-20 text-gray-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16l4.586-4.586a2 
2 0 012.828 0L16 16m-2-2l1.586-
1.586a2 2 0 012.828 0L20 
14m-6-6h.01M6 20h12a2 2 0 
002-2V6a2 2 0 00-2-2H6a2 2 
0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex flex-col flex-grow p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-orange-600 transition-colors leading-tight">
            {recipe.title || "Untitled Recipe"}
          </h3>
          <p className="text-sm text-gray-600 mb-4 line-clamp-3 leading-relaxed">
            {recipe.description || "No description available."}
          </p>

          {/* Time & Servings */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="flex items-center gap-2 text-sm text-gray-700 bg-orange-50 px-3 py-2 rounded-lg">
              <span className="text-xs text-gray-500">Time</span>
              <span className="font-semibold">
                {recipe.cookingTime || "-"}
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-700 bg-blue-50 px-3 py-2 rounded-lg">
              <span className="text-xs text-gray-500">Servings</span>
              <span className="font-semibold">{recipe.servings || "4"}</span>
            </div>
          </div>

          {/* Tags */}
          {recipe.tags && recipe.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {recipe.tags.slice(0, 3).map((tag, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-semibold rounded-full border border-blue-200"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* View Recipe Button */}
          <div className="mt-auto pt-4">
            <div className="block text-center bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 shadow-md hover:shadow-xl transform hover:scale-105">
              View Full Recipe
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default RecipeCard;
