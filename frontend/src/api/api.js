


// api/api.js
import axios from "axios";

// 🌐 Use environment variable or fallback to localhost
const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// ⚙️ Axios instance with better configuration
const API = axios.create({
  baseURL: BASE_URL + "/api",
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

// 🔑 Request interceptor - Attach token automatically
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 🚦 Response interceptor - Handle errors globally
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

// 🛡️ Global error handler
const handleRequest = async (request) => {
  try {
    const response = await request();
    return response.data;
  } catch (err) {
    const errorMessage = err.response?.data?.error || 
                        err.response?.data?.message || 
                        err.message || 
                        "An error occurred";
    console.error("API Error:", errorMessage);
    throw new Error(errorMessage);
  }
};

/* ============================
   🔐 AUTHENTICATION APIs
============================ */
export const registerUser = (data) =>
  handleRequest(() => API.post("/auth/register", data));

export const loginUser = (data) =>
  handleRequest(() => API.post("/auth/login", data));

export const getCurrentUser = () =>
  handleRequest(() => API.get("/auth/me"));

export const updateUserProfile = (data) =>
  handleRequest(() => API.put("/auth/profile", data));

/* ============================
   🍲 RECIPE APIs
============================ */
export const createRecipe = (formData) =>
  handleRequest(() =>
    API.post("/recipes", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    })
  );

export const updateRecipe = (id, formData) =>
  handleRequest(() =>
    API.put(`/recipes/${id}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    })
  );

export const getRecipeById = (id) =>
  handleRequest(() => API.get(`/recipes/${id}`));

export const getAllRecipes = () =>
  handleRequest(() => API.get("/recipes/all"));

export const deleteRecipe = (id) =>
  handleRequest(() => API.delete(`/recipes/${id}`));

export const searchRecipes = (query) =>
  handleRequest(() =>
    API.get(`/recipes/search`, { params: { q: query } })
  );

export const getUserRecipes = () =>
  handleRequest(() => API.get("/recipes/user/me"));

export const getRecipesByCategory = (category) =>
  handleRequest(() => API.get(`/recipes/category/${category}`));

/* ============================
   ❤️ FAVORITES APIs
============================ */
export const addToFavorites = (recipeId) =>
  handleRequest(() => API.post(`/favorites/${recipeId}`));

export const removeFromFavorites = (recipeId) =>
  handleRequest(() => API.delete(`/favorites/${recipeId}`));

export const getFavorites = () =>
  handleRequest(() => API.get("/favorites"));

export const checkIfFavorite = (recipeId) =>
  handleRequest(() => API.get(`/favorites/check/${recipeId}`));

/* ============================
   🏷️ CATEGORY APIs
============================ */
export const getAllCategories = () =>
  handleRequest(() => API.get("/categories"));

/* ============================
   📊 HELPER FUNCTIONS
============================ */
export const getImageUrl = (photoPath) => {
  if (!photoPath) return null;
  
  // If it's already a full URL, return it
  if (photoPath.startsWith('http://') || photoPath.startsWith('https://')) {
    return photoPath;
  }
  
  // Handle different path formats
  const cleanPath = photoPath.replace(/\\/g, '/');
  const filename = cleanPath.split('/').pop();
  
  const baseUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";
  return `${baseUrl}/uploads/${filename}`;
};

export default API;