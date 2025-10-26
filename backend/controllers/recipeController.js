const Recipe = require("../models/Recipe");
const fs = require("fs");
const path = require("path");

// ✅ Create a new recipe
exports.createRecipe = async (req, res) => {
  try {
    const {
      title,
      description,
      ingredients,
      instructions,
      cuisine,
      tags,
      servings,
      cookingTime,
      difficulty,
      type,
    } = req.body;

    // Require authentication
    const createdBy = req.user?.id;
    if (!createdBy) {
      return res.status(401).json({ message: "Unauthorized: User ID missing" });
    }

    // Validate required fields
    if (!title || !description || !ingredients || !instructions) {
      return res
        .status(400)
        .json({ message: "All required fields must be provided" });
    }

    // Safely parse ingredients
    let parsedIngredients;
    try {
      parsedIngredients =
        typeof ingredients === "string" ? JSON.parse(ingredients) : ingredients;
    } catch {
      return res.status(400).json({ message: "Invalid ingredients format" });
    }

    // Safely parse tags
    let parsedTags = [];
    if (tags) {
      try {
        parsedTags = typeof tags === "string" ? JSON.parse(tags) : tags;
      } catch {
        parsedTags = [];
      }
    }

    const photo = req.file ? `/uploads/${req.file.filename}` : null;

    const recipe = new Recipe({
      title,
      description,
      ingredients: parsedIngredients,
      instructions,
      cuisine,
      tags: parsedTags,
      servings,
      cookingTime,
      difficulty,
      type,
      photo,
      createdBy,
    });

    await recipe.save();
    res.status(201).json({ message: "✅ Recipe created successfully", recipe });
  } catch (err) {
    console.error("❌ Create Recipe Error:", err);
    res
      .status(500)
      .json({ error: err.message || "Server error while creating recipe" });
  }
};

// ✅ Get all recipes
exports.getAllRecipes = async (req, res) => {
  try {
    const recipes = await Recipe.find()
      .populate("createdBy", "name email")
      .sort({ createdAt: -1 });
    res.json(recipes);
  } catch (err) {
    console.error("❌ Get All Recipes Error:", err);
    res.status(500).json({ error: "Server error while fetching recipes" });
  }
};

// ✅ Get recipe by ID
exports.getRecipeById = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id).populate(
      "createdBy",
      "name email"
    );
    if (!recipe) return res.status(404).json({ message: "Recipe not found" });
    res.json(recipe);
  } catch (err) {
    console.error("❌ Get Recipe by ID Error:", err);
    res.status(500).json({ error: "Server error while fetching recipe" });
  }
};

// ✅ Search recipes by keyword
exports.searchRecipes = async (req, res) => {
  try {
    const query = req.query.q || "";
    const recipes = await Recipe.find({
      title: { $regex: query, $options: "i" },
    });
    res.json(recipes);
  } catch (error) {
    res.status(500).json({ message: "Error searching recipes", error });
  }
};


// ✅ Update a recipe
exports.updateRecipe = async (req, res) => {
  try {
    const { id } = req.params;

    const existingRecipe = await Recipe.findById(id);
    if (!existingRecipe)
      return res.status(404).json({ message: "Recipe not found" });

    if (req.user && existingRecipe.createdBy.toString() !== req.user.id) {
      return res
        .status(403)
        .json({ message: "You are not authorized to edit this recipe" });
    }

    const updatedData = { ...req.body };

    // Parse arrays if necessary
    if (
      updatedData.ingredients &&
      typeof updatedData.ingredients === "string"
    ) {
      try {
        updatedData.ingredients = JSON.parse(updatedData.ingredients);
      } catch {
        return res.status(400).json({ message: "Invalid ingredients format" });
      }
    }

    if (updatedData.tags && typeof updatedData.tags === "string") {
      try {
        updatedData.tags = JSON.parse(updatedData.tags);
      } catch {
        updatedData.tags = [];
      }
    }

    // Handle photo replacement safely
    if (req.file) {
      if (existingRecipe.photo) {
        const oldPath = path.join(__dirname, "..", existingRecipe.photo);
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
      }
      updatedData.photo = `/uploads/${req.file.filename}`;
    }

    const updatedRecipe = await Recipe.findByIdAndUpdate(id, updatedData, {
      new: true,
      runValidators: true,
    });

    res.json({
      message: "✅ Recipe updated successfully",
      recipe: updatedRecipe,
    });
  } catch (err) {
    console.error("❌ Update Recipe Error:", err);
    res.status(500).json({ error: "Server error while updating recipe" });
  }
};

// ✅ Delete a recipe
exports.deleteRecipe = async (req, res) => {
  try {
    const { id } = req.params;

    const recipe = await Recipe.findById(id);
    if (!recipe) return res.status(404).json({ message: "Recipe not found" });

    if (req.user && recipe.createdBy.toString() !== req.user.id) {
      return res
        .status(403)
        .json({ message: "You are not authorized to delete this recipe" });
    }

    // Delete image if exists
    if (recipe.photo) {
      const filePath = path.join(__dirname, "..", recipe.photo);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }

    await recipe.deleteOne();
    res.json({ message: "✅ Recipe deleted successfully" });
  } catch (err) {
    console.error("❌ Delete Recipe Error:", err);
    res.status(500).json({ error: "Server error while deleting recipe" });
  }
};

// ✅ Get recipes by cuisine
exports.getRecipesByCuisine = async (req, res) => {
  try {
    const cuisine = req.params.cuisine;
    const recipes = await Recipe.find({
      cuisine: { $regex: cuisine, $options: "i" },
    });
    res.json(recipes);
  } catch (err) {
    console.error("❌ Get Recipes by Cuisine Error:", err);
    res
      .status(500)
      .json({ error: "Server error while fetching cuisine recipes" });
  }
};

// ✅ Get recipes by type (Veg / Non-Veg)
exports.getRecipesByType = async (req, res) => {
  try {
    const type = req.params.type;
    const recipes = await Recipe.find({
      type: { $regex: type, $options: "i" },
    });
    res.json(recipes);
  } catch (err) {
    console.error("❌ Get Recipes by Type Error:", err);
    res.status(500).json({ error: "Server error while fetching type recipes" });
  }
};

// ✅ Get user’s own recipes
exports.getUserRecipes = async (req, res) => {
  try {
    const userId = req.user.id;
    const recipes = await Recipe.find({ createdBy: userId }).sort({
      createdAt: -1,
    });
    res.json(recipes);
  } catch (err) {
    console.error("❌ Get User Recipes Error:", err);
    res.status(500).json({ error: "Server error while fetching your recipes" });
  }
};
