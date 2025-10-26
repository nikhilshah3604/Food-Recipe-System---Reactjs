
import React from "react";
import RecipeForm from "../components/RecipeForm";

export default function AddRecipe() {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Add New Recipe</h2>
      <RecipeForm />
    </div>
  );
}
