
import React, { useState, useEffect } from "react";
import { createRecipe } from "../api/api";
import { useNavigate } from "react-router-dom";

const RecipeForm = ({ existingRecipe, onSubmit }) => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    ingredients: [{ name: "", quantity: "" }],
    instructions: "",
    cuisine: "",
    tags: "",
    servings: "",
    cookingTime: "",
    difficulty: "Easy",
    type: "Veg",
    photo: null,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [imagePreview, setImagePreview] = useState(null);

  // Prefill form if editing
  useEffect(() => {
    if (existingRecipe) {
      setFormData({
        title: existingRecipe.title || "",
        description: existingRecipe.description || "",
        ingredients:
          existingRecipe.ingredients?.length > 0
            ? existingRecipe.ingredients
            : [{ name: "", quantity: "" }],
        instructions: existingRecipe.instructions || "",
        cuisine: existingRecipe.cuisine || "",
        tags: existingRecipe.tags?.join(", ") || "",
        servings: existingRecipe.servings || "",
        cookingTime: existingRecipe.cookingTime || "",
        difficulty: existingRecipe.difficulty || "Easy",
        type: existingRecipe.type || "Veg",
        photo: null,
      });

      // Set existing image preview if available
      if (existingRecipe.photoUrl || existingRecipe.photo) {
        setImagePreview(existingRecipe.photoUrl || existingRecipe.photo);
      }
    }
  }, [existingRecipe]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError("");
  };

  const handleIngredientChange = (index, field, value) => {
    const updatedIngredients = [...formData.ingredients];
    updatedIngredients[index][field] = value;
    setFormData((prev) => ({ ...prev, ingredients: updatedIngredients }));
  };

  const addIngredient = () => {
    setFormData((prev) => ({
      ...prev,
      ingredients: [...prev.ingredients, { name: "", quantity: "" }],
    }));
  };

  const removeIngredient = (index) => {
    if (formData.ingredients.length > 1) {
      const updatedIngredients = formData.ingredients.filter((_, i) => i !== index);
      setFormData((prev) => ({ ...prev, ingredients: updatedIngredients }));
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file size (5MB max)
      if (file.size > 5 * 1024 * 1024) {
        setError("Image size should be less than 5MB");
        return;
      }

      // Validate file type
      if (!file.type.startsWith('image/')) {
        setError("Please upload an image file");
        return;
      }

      setFormData((prev) => ({ ...prev, photo: file }));
      
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
      setError("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Validation
    if (formData.ingredients.some(ing => !ing.name.trim() || !ing.quantity.trim())) {
      setError("Please fill in all ingredient fields");
      setLoading(false);
      return;
    }

    try {
      const data = new FormData();
      
      for (let key in formData) {
        if (key === "ingredients") {
          data.append(key, JSON.stringify(formData.ingredients));
        } else if (key === "photo" && formData.photo) {
          data.append(key, formData.photo);
        } else if (key !== "photo") {
          data.append(key, formData[key]);
        }
      }

      if (existingRecipe?._id && onSubmit) {
        // Edit mode
        await onSubmit(data);
      } else {
        // Add new recipe
        await createRecipe(data);
        navigate("/profile");
      }
    } catch (error) {
      console.error("Error saving recipe:", error);
      setError(error.message || "Failed to save recipe. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-8 my-8">
      {/* Header */}
      <div className="mb-8 text-center">
        <div className="inline-block p-3 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl shadow-lg mb-4">
          <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
        </div>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          {existingRecipe ? "Edit Recipe" : "Add New Recipe"}
        </h2>
        <p className="text-gray-600">
          {existingRecipe ? "Update your recipe details" : "Share your delicious recipe with the community"}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 rounded-lg">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              {error}
            </div>
          </div>
        )}

        {/* Title */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Recipe Title *
          </label>
          <input
            type="text"
            name="title"
            value={formData.title}
            placeholder="e.g., Creamy Pasta Carbonara"
            onChange={handleChange}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            required
            disabled={loading}
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Description *
          </label>
          <textarea
            name="description"
            value={formData.description}
            placeholder="Brief description of your recipe..."
            onChange={handleChange}
            rows={3}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
            required
            disabled={loading}
          />
        </div>

        {/* Ingredients */}
        <div className="bg-orange-50 rounded-xl p-6 border-2 border-orange-100">
          <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span className="text-2xl">🥗</span>
            Ingredients *
          </h3>
          <div className="space-y-3">
            {formData.ingredients.map((ingredient, index) => (
              <div key={index} className="flex gap-3">
                <input
                  type="text"
                  placeholder="Ingredient name"
                  value={ingredient.name}
                  onChange={(e) =>
                    handleIngredientChange(index, "name", e.target.value)
                  }
                  className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                  required
                  disabled={loading}
                />
                <input
                  type="text"
                  placeholder="Quantity"
                  value={ingredient.quantity}
                  onChange={(e) =>
                    handleIngredientChange(index, "quantity", e.target.value)
                  }
                  className="w-32 px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                  required
                  disabled={loading}
                />
                {formData.ingredients.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeIngredient(index)}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 rounded-xl transition-colors font-semibold"
                    disabled={loading}
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={addIngredient}
            className="mt-4 text-orange-600 hover:text-orange-700 font-semibold flex items-center gap-2"
            disabled={loading}
          >
            <span className="text-xl">+</span> Add Another Ingredient
          </button>
        </div>

        {/* Instructions */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Cooking Instructions *
          </label>
          <textarea
            name="instructions"
            value={formData.instructions}
            placeholder="Step by step instructions..."
            onChange={handleChange}
            rows={6}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
            required
            disabled={loading}
          />
          <p className="text-xs text-gray-500 mt-2">
            Tip: Number your steps (1. First step 2. Second step...)
          </p>
        </div>

        {/* Row 1: Cuisine & Tags */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Cuisine Type
            </label>
            <input
              type="text"
              name="cuisine"
              value={formData.cuisine}
              placeholder="e.g., Italian, Indian, Mexican"
              onChange={handleChange}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
              disabled={loading}
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Tags (comma separated)
            </label>
            <input
              type="text"
              name="tags"
              value={formData.tags}
              placeholder="e.g., quick, healthy, dinner"
              onChange={handleChange}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
              disabled={loading}
            />
          </div>
        </div>

        {/* Row 2: Servings & Cooking Time */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Servings
            </label>
            <input
              type="number"
              name="servings"
              value={formData.servings}
              placeholder="e.g., 4"
              onChange={handleChange}
              min="1"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
              disabled={loading}
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Cooking Time (minutes)
            </label>
            <input
              type="number"
              name="cookingTime"
              value={formData.cookingTime}
              placeholder="e.g., 30"
              onChange={handleChange}
              min="1"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
              disabled={loading}
            />
          </div>
        </div>

        {/* Row 3: Difficulty & Type */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Difficulty Level
            </label>
            <select
              name="difficulty"
              value={formData.difficulty}
              onChange={handleChange}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
              disabled={loading}
            >
              <option value="Easy">🟢 Easy</option>
              <option value="Medium">🟡 Medium</option>
              <option value="Hard">🔴 Hard</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Recipe Type
            </label>
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
              disabled={loading}
            >
              <option value="Veg">🥗 Vegetarian</option>
              <option value="Non-Veg">🍗 Non-Vegetarian</option>
            </select>
          </div>
        </div>

        {/* Photo Upload */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Recipe Photo
          </label>
          <div className="flex items-start gap-4">
            <label className="flex-1 cursor-pointer">
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-orange-500 transition-colors">
                <svg className="w-12 h-12 text-gray-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <p className="text-gray-600 font-medium mb-1">Click to upload image</p>
                <p className="text-xs text-gray-500">PNG, JPG up to 5MB</p>
              </div>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
                disabled={loading}
              />
            </label>
            
            {/* Image Preview */}
            {imagePreview && (
              <div className="w-48 h-48 rounded-xl overflow-hidden border-2 border-gray-200">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              {existingRecipe ? "Updating..." : "Creating..."}
            </span>
          ) : (
            <span className="flex items-center justify-center gap-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              {existingRecipe ? "Update Recipe" : "Create Recipe"}
            </span>
          )}
        </button>
      </form>
    </div>
  );
};

export default RecipeForm;