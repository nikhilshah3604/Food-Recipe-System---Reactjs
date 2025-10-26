// server.js
const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const path = require("path");

// Load environment variables
dotenv.config();

// Import routes
const recipeRoutes = require("./routes/recipes");
const authRoutes = require("./routes/auth");

const app = express();

// ====== MIDDLEWARE ======
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.join(__dirname, "uploads"))); // serve uploaded images

// ====== ROUTES ======
app.use("/api/auth", authRoutes);
app.use("/api/recipes", recipeRoutes);

// Default route
app.get("/", (req, res) => {
  res.send("🍽️ Food Recipe API is running successfully!");
});

// ====== DATABASE CONNECTION ======
const PORT = process.env.PORT || 5000;
const MONGO_URI =
  process.env.MONGO_URI || "mongodb://localhost:27017/foodRecipenew";

mongoose
  .connect(MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("✅ MongoDB connected successfully!");
    app.listen(PORT, () =>
      console.log(`🚀 Server running at http://localhost:${PORT}`)
    );
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1); // stop server if DB fails
  });

// ====== GLOBAL ERROR HANDLER ======
app.use((err, req, res, next) => {
  console.error("Global Error:", err.stack);
  res.status(500).json({ error: err.message || "Something went wrong!" });
});
