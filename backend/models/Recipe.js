
const mongoose = require("mongoose");

const ingredientSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  quantity: { type: String, required: true, trim: true },
}, { _id: false }); // Don't create _id for subdocuments

const recipeSchema = new mongoose.Schema(
  {
    title: { 
      type: String, 
      required: [true, 'Recipe title is required'],
      trim: true,
      maxlength: [100, 'Title cannot exceed 100 characters']
    },
    description: { 
      type: String, 
      required: [true, 'Recipe description is required'],
      trim: true,
      maxlength: [500, 'Description cannot exceed 500 characters']
    },
    ingredients: { 
      type: [ingredientSchema], 
      required: [true, 'At least one ingredient is required'],
      validate: {
        validator: function(v) {
          return v && v.length > 0;
        },
        message: 'Recipe must have at least one ingredient'
      }
    },
    instructions: { 
      type: String, 
      required: [true, 'Cooking instructions are required'],
      trim: true
    },
    cuisine: { 
      type: String,
      trim: true,
      default: 'Other'
    },
    tags: [{ 
      type: String,
      trim: true,
      lowercase: true
    }],
    servings: { 
      type: Number, 
      required: [true, 'Number of servings is required'],
      min: [1, 'Servings must be at least 1']
    },
    cookingTime: { 
      type: String,
      required: [true, 'Cooking time is required'],
      trim: true
    },
    difficulty: {
      type: String,
      enum: {
        values: ["Easy", "Medium", "Hard"],
        message: '{VALUE} is not a valid difficulty level'
      },
      default: "Easy",
    },
    type: { 
      type: String, 
      enum: {
        values: ["Veg", "Non-Veg"],
        message: '{VALUE} is not a valid recipe type'
      },
      required: [true, 'Recipe type is required']
    },
    photo: { 
      type: String,
      default: null
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, 'Recipe creator is required'],
      index: true // Add index for faster queries
    },
  },
  { 
    timestamps: true // Adds createdAt and updatedAt automatically
  }
);

// Add indexes for better search performance
recipeSchema.index({ title: 'text', description: 'text', cuisine: 'text' });
recipeSchema.index({ type: 1 });
recipeSchema.index({ difficulty: 1 });
recipeSchema.index({ cuisine: 1 });
recipeSchema.index({ createdBy: 1 });

// Virtual for getting photo URL
recipeSchema.virtual('photoUrl').get(function() {
  if (this.photo) {
    // If photo is already a full URL, return it
    if (this.photo.startsWith('http')) {
      return this.photo;
    }
    // Otherwise, assume it's a relative path
    return `${process.env.BASE_URL || 'http://localhost:5000'}${this.photo}`;
  }
  return null;
});

// Method to format recipe data for response
recipeSchema.methods.toJSON = function() {
  const recipe = this.toObject({ virtuals: true });
  return recipe;
};

module.exports = mongoose.model("Recipe", recipeSchema);