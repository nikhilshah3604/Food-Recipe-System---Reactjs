const express = require("express");
const { verifyToken } = require("../middleware/auth");
const upload = require("../middleware/upload");
const {
  createRecipe,
  getRecipeById,
  updateRecipe,
  deleteRecipe,
  getAllRecipes,
  getUserRecipes,
  searchRecipes,
  getRecipesByCuisine,
  getRecipesByType,
} = require("../controllers/recipeController");

const router = express.Router();

// ✅ Search
router.get("/search", searchRecipes); // /api/recipes/search?q=pasta

// ✅ General Routes
router.get("/all", getAllRecipes);
router.get("/cuisine/:cuisine", getRecipesByCuisine);
router.get("/type/:type", getRecipesByType);

router.post("/", verifyToken, upload.single("photo"), createRecipe);
router.get("/user/me", verifyToken, getUserRecipes);
router.put("/:id", verifyToken, upload.single("photo"), updateRecipe);
router.delete("/:id", verifyToken, deleteRecipe);
router.get("/:id", getRecipeById);

module.exports = router;
