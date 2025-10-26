// import React, { useEffect, useState } from "react";
// import { useParams, Link, useNavigate } from "react-router-dom";
// import { 
//   HiArrowNarrowLeft, 
//   HiPencilAlt, 
//   HiHome,
//   HiHeart,
//   HiShare,
//   HiPrinter,
//   HiClock,
//   HiUserCircle,
//   HiCalendar
// } from "react-icons/hi";
// import { FiBookOpen, FiList } from "react-icons/fi";
// import { BsClock, BsTags, BsFire } from "react-icons/bs";
// import { MdRestaurant, MdTimer } from "react-icons/md";
// import { GiCook } from "react-icons/gi";
// import API from "../api/api";

// const RecipeDetail = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const [recipe, setRecipe] = useState(null);
//   const [activeTab, setActiveTab] = useState('ingredients');
//   const [isSaved, setIsSaved] = useState(false);
//   const [currentUser, setCurrentUser] = useState(null);

//   useEffect(() => {
//     // Get current logged-in user from localStorage or your auth context
//     const user = JSON.parse(localStorage.getItem('user'));
//     setCurrentUser(user);

//     API.get(`/recipes/${id}`)
//       .then((res) => {
//         console.log("Recipe data:", res.data);
//         setRecipe(res.data);
//       })
//       .catch((err) => {
//         console.log(err);
//       });
//   }, [id]);

//   // Check if the current user is the owner of the recipe
//   const isOwner = () => {
//     if (!currentUser || !recipe || !recipe.createdBy) {
//       return false;
//     }
//     // Compare user IDs - handle both _id and id fields
//     const currentUserId = currentUser._id || currentUser.id;
//     const recipeCreatorId = recipe.createdBy._id || recipe.createdBy.id;
//     return currentUserId === recipeCreatorId;
//   };

//   const handlePrint = () => {
//     window.print();
//   };

//   const handleShare = async () => {
//     if (navigator.share) {
//       try {
//         await navigator.share({
//           title: recipe.title,
//           text: recipe.description,
//           url: window.location.href,
//         });
//       } catch (err) {
//         console.log('Error sharing:', err);
//       }
//     } else {
//       navigator.clipboard.writeText(window.location.href);
//       alert('Link copied to clipboard!');
//     }
//   };

//   const toggleSave = () => {
//     setIsSaved(!isSaved);
//   };

//   const formatDate = (dateString) => {
//     const date = new Date(dateString);
//     return date.toLocaleDateString('en-US', { 
//       year: 'numeric', 
//       month: 'long', 
//       day: 'numeric' 
//     });
//   };

//   // Get photo URL - handle both photoUrl and photo fields
//   const getPhotoUrl = () => {
//     if (recipe.photoUrl) {
//       return recipe.photoUrl;
//     }
//     if (recipe.photo) {
//       // If photo is a full path, extract filename and construct URL
//       if (recipe.photo.includes('\\') || recipe.photo.includes('/')) {
//         const filename = recipe.photo.split(/[\\\/]/).pop();
//         return `http://localhost:5000/uploads/${filename}`;
//       }
//       return `http://localhost:5000${recipe.photo}`;
//     }
//     return null;
//   };

//   if (!recipe) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 flex items-center justify-center">
//         <div className="text-center">
//           <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-orange-500 mb-4"></div>
//           <p className="text-lg text-gray-700 font-medium">Loading delicious recipe...</p>
//         </div>
//       </div>
//     );
//   }

//   const photoUrl = getPhotoUrl();

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
//       {/* Hero Section with Image */}
//       <div className="relative h-[450px] bg-gradient-to-br from-gray-900 to-gray-700 overflow-hidden">
//         {photoUrl && (
//           <>
//             <img
//               src={photoUrl}
//               alt={recipe.title}
//               className="absolute inset-0 w-full h-full object-cover opacity-70"
//               onError={(e) => {
//                 e.target.style.display = 'none';
//                 console.error('Image failed to load:', photoUrl);
//               }}
//             />
//             <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent"></div>
//           </>
//         )}

//         {/* Navigation Bar */}
//         <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
//           <div className="flex items-center justify-between">
//             <button
//               onClick={() => navigate(-1)}
//               className="flex items-center gap-2 text-white hover:text-orange-300 transition-colors bg-black/30 backdrop-blur-sm px-4 py-2 rounded-lg font-medium"
//             >
//               <HiArrowNarrowLeft className="text-xl" />
//               <span>Back</span>
//             </button>

//             <Link
//               to="/"
//               className="flex items-center gap-2 text-white hover:text-orange-300 transition-colors bg-black/30 backdrop-blur-sm px-4 py-2 rounded-lg font-medium"
//             >
//               <HiHome className="text-xl" />
//               <span className="hidden sm:inline">Home</span>
//             </Link>
//           </div>
//         </div>

//         {/* Title Section */}
//         <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 z-10">
//           <div className="max-w-7xl mx-auto">
//             <div className="flex flex-wrap gap-2 mb-4">
//               {recipe.cuisine && (
//                 <span className="px-4 py-1.5 bg-orange-500 text-white text-sm font-bold rounded-full shadow-lg">
//                   {recipe.cuisine}
//                 </span>
//               )}
//               {recipe.type && (
//                 <span className={`px-4 py-1.5 text-sm font-bold rounded-full shadow-lg ${
//                   recipe.type.toLowerCase() === 'veg' 
//                     ? 'bg-green-500 text-white' 
//                     : 'bg-red-500 text-white'
//                 }`}>
//                   {recipe.type}
//                 </span>
//               )}
//               {recipe.difficulty && (
//                 <span className={`px-4 py-1.5 text-sm font-bold rounded-full shadow-lg ${
//                   recipe.difficulty.toLowerCase() === 'easy' ? 'bg-green-400 text-white' :
//                   recipe.difficulty.toLowerCase() === 'medium' ? 'bg-yellow-500 text-white' :
//                   'bg-red-600 text-white'
//                 }`}>
//                   {recipe.difficulty}
//                 </span>
//               )}
//             </div>
//             <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3 drop-shadow-2xl">
//               {recipe.title}
//             </h1>
//             <p className="text-base sm:text-lg text-gray-100 max-w-3xl drop-shadow-lg">
//               {recipe.description}
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Main Content */}
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20 pb-12">
//         {/* Quick Info Cards */}
//         <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-8">
//           <div className="bg-white rounded-xl shadow-lg p-4 text-center transform hover:scale-105 transition-transform">
//             <HiClock className="text-3xl sm:text-4xl text-orange-500 mx-auto mb-2" />
//             <div className="text-xl sm:text-2xl font-bold text-gray-800">
//               {recipe.cookingTime || "N/A"}
//             </div>
//             <div className="text-xs sm:text-sm text-gray-500">Cooking Time</div>
//           </div>
//           <div className="bg-white rounded-xl shadow-lg p-4 text-center transform hover:scale-105 transition-transform">
//             <MdRestaurant className="text-3xl sm:text-4xl text-amber-500 mx-auto mb-2" />
//             <div className="text-xl sm:text-2xl font-bold text-gray-800">
//               {recipe.servings || "4"}
//             </div>
//             <div className="text-xs sm:text-sm text-gray-500">Servings</div>
//           </div>
//           <div className="bg-white rounded-xl shadow-lg p-4 text-center transform hover:scale-105 transition-transform">
//             <GiCook className="text-3xl sm:text-4xl text-yellow-500 mx-auto mb-2" />
//             <div className="text-xl sm:text-2xl font-bold text-gray-800">
//               {recipe.difficulty || "Medium"}
//             </div>
//             <div className="text-xs sm:text-sm text-gray-500">Difficulty</div>
//           </div>
//           <div className="bg-white rounded-xl shadow-lg p-4 text-center transform hover:scale-105 transition-transform">
//             <BsTags className="text-3xl sm:text-4xl text-red-500 mx-auto mb-2" />
//             <div className="text-xl sm:text-2xl font-bold text-gray-800">
//               {recipe.type || "Veg"}
//             </div>
//             <div className="text-xs sm:text-sm text-gray-500">Type</div>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//           {/* Main Content Area */}
//           <div className="lg:col-span-2 space-y-6">
//             {/* Tab Navigation */}
//             <div className="bg-white rounded-xl shadow-lg p-2 flex gap-2">
//               <button
//                 onClick={() => setActiveTab('ingredients')}
//                 className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg font-semibold transition-all text-sm sm:text-base ${
//                   activeTab === 'ingredients'
//                     ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-md'
//                     : 'text-gray-600 hover:bg-gray-100'
//                 }`}
//               >
//                 <FiList className="text-lg" />
//                 <span>Ingredients</span>
//               </button>
//               <button
//                 onClick={() => setActiveTab('instructions')}
//                 className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg font-semibold transition-all text-sm sm:text-base ${
//                   activeTab === 'instructions'
//                     ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-md'
//                     : 'text-gray-600 hover:bg-gray-100'
//                 }`}
//               >
//                 <FiBookOpen className="text-lg" />
//                 <span>Instructions</span>
//               </button>
//             </div>

//             {/* Tab Content */}
//             <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8">
//               {activeTab === 'ingredients' && (
//                 <div>
//                   <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6 flex items-center gap-3">
//                     <div className="p-2 bg-orange-100 rounded-lg">
//                       <FiList className="text-orange-600 text-xl" />
//                     </div>
//                     Ingredients
//                   </h2>
//                   {recipe.ingredients && recipe.ingredients.length > 0 ? (
//                     <div className="space-y-3">
//                       {recipe.ingredients.map((ingredient, index) => (
//                         <div
//                           key={ingredient._id || index}
//                           className="flex items-start gap-3 p-4 rounded-lg hover:bg-orange-50 transition-colors border border-transparent hover:border-orange-200"
//                         >
//                           <div className="flex-shrink-0 mt-1">
//                             <div className="w-6 h-6 bg-gradient-to-br from-orange-500 to-amber-500 text-white rounded-full flex items-center justify-center text-sm font-bold shadow-md">
//                               ✓
//                             </div>
//                           </div>
//                           <div className="flex-1">
//                             <span className="text-gray-800 font-semibold text-sm sm:text-base">
//                               {ingredient.name || ingredient}
//                             </span>
//                             {ingredient.quantity && (
//                               <span className="ml-2 text-orange-600 font-medium text-sm">
//                                 ({ingredient.quantity})
//                               </span>
//                             )}
//                           </div>
//                         </div>
//                       ))}
//                     </div>
//                   ) : (
//                     <p className="text-gray-500 text-center py-8">No ingredients listed.</p>
//                   )}
//                 </div>
//               )}

//               {activeTab === 'instructions' && (
//                 <div>
//                   <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6 flex items-center gap-3">
//                     <div className="p-2 bg-amber-100 rounded-lg">
//                       <FiBookOpen className="text-amber-600 text-xl" />
//                     </div>
//                     Cooking Instructions
//                   </h2>
//                   {recipe.instructions ? (
//                     <div className="space-y-4">
//                       {/* If instructions is a string, split by numbers or newlines */}
//                       {typeof recipe.instructions === 'string' ? (
//                         recipe.instructions
//                           .split(/\d+\.\s+/)
//                           .filter(step => step.trim())
//                           .map((step, index) => (
//                             <div
//                               key={index}
//                               className="flex gap-4 p-5 rounded-xl bg-gradient-to-r from-orange-50 via-amber-50 to-yellow-50 border-l-4 border-orange-500 shadow-sm hover:shadow-md transition-shadow"
//                             >
//                               <div className="flex-shrink-0">
//                                 <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-amber-500 text-white rounded-full flex items-center justify-center text-lg font-bold shadow-lg">
//                                   {index + 1}
//                                 </div>
//                               </div>
//                               <p className="text-gray-700 leading-relaxed pt-1 text-sm sm:text-base">
//                                 {step.trim()}
//                               </p>
//                             </div>
//                           ))
//                       ) : Array.isArray(recipe.instructions) ? (
//                         recipe.instructions.map((step, index) => (
//                           <div
//                             key={index}
//                             className="flex gap-4 p-5 rounded-xl bg-gradient-to-r from-orange-50 via-amber-50 to-yellow-50 border-l-4 border-orange-500 shadow-sm hover:shadow-md transition-shadow"
//                           >
//                             <div className="flex-shrink-0">
//                               <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-amber-500 text-white rounded-full flex items-center justify-center text-lg font-bold shadow-lg">
//                                 {index + 1}
//                               </div>
//                             </div>
//                             <p className="text-gray-700 leading-relaxed pt-1 text-sm sm:text-base">
//                               {step}
//                             </p>
//                           </div>
//                         ))
//                       ) : (
//                         <div className="p-5 rounded-xl bg-gradient-to-r from-orange-50 via-amber-50 to-yellow-50 border-l-4 border-orange-500">
//                           <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
//                             {recipe.instructions}
//                           </p>
//                         </div>
//                       )}
//                     </div>
//                   ) : (
//                     <p className="text-gray-500 text-center py-8">No instructions available.</p>
//                   )}
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* Sidebar */}
//           <div className="space-y-6">
//             {/* Action Buttons */}
//             <div className="bg-white rounded-xl shadow-lg p-6">
//               <h3 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h3>
//               <div className="space-y-3">
//                 <button 
//                   onClick={toggleSave}
//                   className={`w-full flex items-center justify-center gap-2 font-semibold py-3 px-4 rounded-lg transition-all shadow-md hover:shadow-lg ${
//                     isSaved 
//                       ? 'bg-red-500 hover:bg-red-600 text-white' 
//                       : 'bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white'
//                   }`}
//                 >
//                   <HiHeart className="text-xl" />
//                   {isSaved ? 'Saved' : 'Save Recipe'}
//                 </button>
//                 <button 
//                   onClick={handleShare}
//                   className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white font-semibold py-3 px-4 rounded-lg transition-all shadow-md hover:shadow-lg"
//                 >
//                   <HiShare className="text-xl" />
//                   Share Recipe
//                 </button>
//                 <button 
//                   onClick={handlePrint}
//                   className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 text-white font-semibold py-3 px-4 rounded-lg transition-all shadow-md hover:shadow-lg"
//                 >
//                   <HiPrinter className="text-xl" />
//                   Print Recipe
//                 </button>
//               </div>
//             </div>

//             {/* Edit Button - Only show for recipe owner */}
//             {isOwner() && (
//               <div className="bg-gradient-to-br from-orange-500 to-amber-500 rounded-xl shadow-lg p-6 text-white">
//                 <h3 className="text-xl font-bold mb-2">Your Recipe</h3>
//                 <p className="text-orange-100 text-sm mb-4">Edit this recipe to make changes</p>
//                 <Link
//                   to={`/edit/${recipe._id}`}
//                   className="flex items-center justify-center gap-2 bg-white text-orange-600 font-bold py-3 px-4 rounded-lg hover:bg-orange-50 transition-colors shadow-md"
//                 >
//                   <HiPencilAlt className="text-xl" />
//                   Edit Recipe
//                 </Link>
//               </div>
//             )}

//             {/* Tags Section */}
//             {recipe.tags && recipe.tags.length > 0 && (
//               <div className="bg-white rounded-xl shadow-lg p-6">
//                 <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
//                   <BsTags className="text-orange-500" />
//                   Recipe Tags
//                 </h3>
//                 <div className="flex flex-wrap gap-2">
//                   {recipe.tags.map((tag, index) => (
//                     <span
//                       key={index}
//                       className="px-4 py-2 bg-gradient-to-r from-orange-50 to-amber-50 text-orange-700 text-sm font-semibold rounded-full border-2 border-orange-200 hover:shadow-md transition-shadow"
//                     >
//                       #{tag}
//                     </span>
//                   ))}
//                 </div>
//               </div>
//             )}

//             {/* Chef/Creator Info */}
//             {recipe.createdBy && (
//               <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl shadow-lg p-6 border-2 border-orange-200">
//                 <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
//                   <HiUserCircle className="text-orange-500 text-2xl" />
//                   Recipe by
//                 </h3>
//                 <div className="space-y-2">
//                   <p className="text-orange-700 font-bold text-lg">
//                     {recipe.createdBy.name}
//                   </p>
//                   <p className="text-gray-600 text-sm">
//                     {recipe.createdBy.email}
//                   </p>
//                 </div>
//               </div>
//             )}

//             {/* Creation Date */}
//             {recipe.createdAt && (
//               <div className="bg-white rounded-xl shadow-lg p-6">
//                 <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
//                   <HiCalendar className="text-orange-500 text-xl" />
//                   Created On
//                 </h3>
//                 <p className="text-gray-700 font-medium">
//                   {formatDate(recipe.createdAt)}
//                 </p>
//                 {recipe.updatedAt && recipe.updatedAt !== recipe.createdAt && (
//                   <p className="text-gray-500 text-sm mt-2">
//                     Updated: {formatDate(recipe.updatedAt)}
//                   </p>
//                 )}
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* Print Styles */}
//       <style jsx>{`
//         @media print {
//           .no-print {
//             display: none !important;
//           }
//         }
//       `}</style>
//     </div>
//   );
// };

// export default RecipeDetail;






// src/pages/RecipeDetail.jsx
import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getRecipeById, getImageUrl, addToFavorites, removeFromFavorites } from "../api/api";
import { useAuth } from "../../context/AuthContext";

const RecipeDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);
  const [activeTab, setActiveTab] = useState('ingredients');
  const [isFavorite, setIsFavorite] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { user, isAuthenticated } = useAuth();

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        setLoading(true);
        const data = await getRecipeById(id);
        setRecipe(data);

        // Check if favorite
        const storedFavs = JSON.parse(localStorage.getItem("favorites")) || [];
        setIsFavorite(storedFavs.some(fav => fav._id === data._id));
      } catch (err) {
        setError(err.message || "Failed to load recipe");
      } finally {
        setLoading(false);
      }
    };

    fetchRecipe();
  }, [id]);

  const isOwner = () => {
    if (!user || !recipe || !recipe.createdBy) return false;
    const currentUserId = user._id || user.id;
    const recipeCreatorId = recipe.createdBy._id || recipe.createdBy.id;
    return currentUserId === recipeCreatorId;
  };

  const handlePrint = () => {
    window.print();
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: recipe.title,
          text: recipe.description,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      // Show a temporary message instead of alert
      const button = document.activeElement;
      const originalText = button.innerHTML;
      button.innerHTML = '✓ Link Copied!';
      setTimeout(() => {
        button.innerHTML = originalText;
      }, 2000);
    }
  };

  const toggleFavorite = async () => {
    if (!isAuthenticated) {
      const storedFavs = JSON.parse(localStorage.getItem("favorites")) || [];
      
      if (isFavorite) {
        const updated = storedFavs.filter(fav => fav._id !== recipe._id);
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
      if (isFavorite) {
        await removeFromFavorites(recipe._id);
        setIsFavorite(false);
      } else {
        await addToFavorites(recipe._id);
        setIsFavorite(true);
      }
    } catch (error) {
      console.error("Error toggling favorite:", error);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-orange-500 border-t-transparent mb-4"></div>
          <p className="text-lg text-gray-700 font-medium">Loading recipe...</p>
        </div>
      </div>
    );
  }

  if (error || !recipe) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 flex items-center justify-center px-4">
        <div className="max-w-md mx-auto text-center p-8 bg-white rounded-2xl shadow-xl">
          <div className="w-20 h-20 mx-auto mb-4 bg-red-100 rounded-full flex items-center justify-center">
            <svg className="w-10 h-10 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Recipe Not Found</h2>
          <p className="text-gray-600 mb-6">{error || "This recipe doesn't exist or has been removed."}</p>
          <button
            onClick={() => navigate("/")}
            className="px-6 py-3 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-semibold rounded-xl transition-all shadow-lg"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const photoUrl = getImageUrl(recipe.photo || recipe.photoUrl);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      {/* Hero Section with Image */}
      <div className="relative h-[450px] bg-gradient-to-br from-gray-900 to-gray-700 overflow-hidden">
        {photoUrl && (
          <>
            <img
              src={photoUrl}
              alt={recipe.title}
              className="absolute inset-0 w-full h-full object-cover opacity-70"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent"></div>
          </>
        )}

        {/* Navigation Bar */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-white hover:text-orange-300 transition-colors bg-black/30 backdrop-blur-sm px-4 py-2 rounded-lg font-medium no-print"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span>Back</span>
            </button>

            <Link
              to="/"
              className="flex items-center gap-2 text-white hover:text-orange-300 transition-colors bg-black/30 backdrop-blur-sm px-4 py-2 rounded-lg font-medium no-print"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              <span className="hidden sm:inline">Home</span>
            </Link>
          </div>
        </div>

        {/* Title Section */}
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 z-10">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-wrap gap-2 mb-4">
              {recipe.cuisine && (
                <span className="px-4 py-1.5 bg-orange-500 text-white text-sm font-bold rounded-full shadow-lg">
                  {recipe.cuisine}
                </span>
              )}
              {recipe.type && (
                <span className={`px-4 py-1.5 text-sm font-bold rounded-full shadow-lg ${
                  recipe.type.toLowerCase() === 'veg' 
                    ? 'bg-green-500 text-white' 
                    : 'bg-red-500 text-white'
                }`}>
                  {recipe.type}
                </span>
              )}
              {recipe.difficulty && (
                <span className={`px-4 py-1.5 text-sm font-bold rounded-full shadow-lg ${
                  recipe.difficulty.toLowerCase() === 'easy' ? 'bg-green-400 text-white' :
                  recipe.difficulty.toLowerCase() === 'medium' ? 'bg-yellow-500 text-white' :
                  'bg-red-600 text-white'
                }`}>
                  {recipe.difficulty}
                </span>
              )}
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3 drop-shadow-2xl">
              {recipe.title}
            </h1>
            <p className="text-base sm:text-lg text-gray-100 max-w-3xl drop-shadow-lg">
              {recipe.description}
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20 pb-12">
        {/* Quick Info Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-4 text-center transform hover:scale-105 transition-transform">
            <svg className="w-10 h-10 text-orange-500 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div className="text-xl sm:text-2xl font-bold text-gray-800">
              {recipe.cookingTime || "N/A"}
            </div>
            <div className="text-xs sm:text-sm text-gray-500">Cooking Time</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-4 text-center transform hover:scale-105 transition-transform">
            <svg className="w-10 h-10 text-amber-500 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <div className="text-xl sm:text-2xl font-bold text-gray-800">
              {recipe.servings || "4"}
            </div>
            <div className="text-xs sm:text-sm text-gray-500">Servings</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-4 text-center transform hover:scale-105 transition-transform">
            <svg className="w-10 h-10 text-yellow-500 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
            </svg>
            <div className="text-xl sm:text-2xl font-bold text-gray-800">
              {recipe.difficulty || "Medium"}
            </div>
            <div className="text-xs sm:text-sm text-gray-500">Difficulty</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-4 text-center transform hover:scale-105 transition-transform">
            <svg className="w-10 h-10 text-red-500 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
            </svg>
            <div className="text-xl sm:text-2xl font-bold text-gray-800">
              {recipe.type || "Veg"}
            </div>
            <div className="text-xs sm:text-sm text-gray-500">Type</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-6">
            {/* Tab Navigation */}
            <div className="bg-white rounded-xl shadow-lg p-2 flex gap-2">
              <button
                onClick={() => setActiveTab('ingredients')}
                className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg font-semibold transition-all text-sm sm:text-base ${
                  activeTab === 'ingredients'
                    ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-md'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                </svg>
                <span>Ingredients</span>
              </button>
              <button
                onClick={() => setActiveTab('instructions')}
                className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg font-semibold transition-all text-sm sm:text-base ${
                  activeTab === 'instructions'
                    ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-md'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
                <span>Instructions</span>
              </button>
            </div>

            {/* Tab Content */}
            <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8">
              {activeTab === 'ingredients' && (
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                    <div className="p-2 bg-orange-100 rounded-lg">
                      <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                      </svg>
                    </div>
                    Ingredients
                  </h2>
                  {recipe.ingredients && recipe.ingredients.length > 0 ? (
                    <div className="space-y-3">
                      {recipe.ingredients.map((ingredient, index) => (
                        <div
                          key={ingredient._id || index}
                          className="flex items-start gap-3 p-4 rounded-lg hover:bg-orange-50 transition-colors border border-transparent hover:border-orange-200"
                        >
                          <div className="flex-shrink-0 mt-1">
                            <div className="w-6 h-6 bg-gradient-to-br from-orange-500 to-amber-500 text-white rounded-full flex items-center justify-center text-sm font-bold shadow-md">
                              ✓
                            </div>
                          </div>
                          <div className="flex-1">
                            <span className="text-gray-800 font-semibold text-sm sm:text-base">
                              {ingredient.name || ingredient}
                            </span>
                            {ingredient.quantity && (
                              <span className="ml-2 text-orange-600 font-medium text-sm">
                                ({ingredient.quantity})
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500 text-center py-8">No ingredients listed.</p>
                  )}
                </div>
              )}

              {activeTab === 'instructions' && (
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                    <div className="p-2 bg-amber-100 rounded-lg">
                      <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                    </div>
                    Cooking Instructions
                  </h2>
                  {recipe.instructions ? (
                    <div className="space-y-4">
                      {typeof recipe.instructions === 'string' ? (
                        recipe.instructions
                          .split(/\d+\.\s+/)
                          .filter(step => step.trim())
                          .map((step, index) => (
                            <div
                              key={index}
                              className="flex gap-4 p-5 rounded-xl bg-gradient-to-r from-orange-50 via-amber-50 to-yellow-50 border-l-4 border-orange-500 shadow-sm hover:shadow-md transition-shadow"
                            >
                              <div className="flex-shrink-0">
                                <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-amber-500 text-white rounded-full flex items-center justify-center text-lg font-bold shadow-lg">
                                  {index + 1}
                                </div>
                              </div>
                              <p className="text-gray-700 leading-relaxed pt-1 text-sm sm:text-base">
                                {step.trim()}
                              </p>
                            </div>
                          ))
                      ) : Array.isArray(recipe.instructions) ? (
                        recipe.instructions.map((step, index) => (
                          <div
                            key={index}
                            className="flex gap-4 p-5 rounded-xl bg-gradient-to-r from-orange-50 via-amber-50 to-yellow-50 border-l-4 border-orange-500 shadow-sm hover:shadow-md transition-shadow"
                          >
                            <div className="flex-shrink-0">
                              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-amber-500 text-white rounded-full flex items-center justify-center text-lg font-bold shadow-lg">
                                {index + 1}
                              </div>
                            </div>
                            <p className="text-gray-700 leading-relaxed pt-1 text-sm sm:text-base">
                              {step}
                            </p>
                          </div>
                        ))
                      ) : (
                        <div className="p-5 rounded-xl bg-gradient-to-r from-orange-50 via-amber-50 to-yellow-50 border-l-4 border-orange-500">
                          <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                            {recipe.instructions}
                          </p>
                        </div>
                      )}
                    </div>
                  ) : (
                    <p className="text-gray-500 text-center py-8">No instructions available.</p>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Action Buttons */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button 
                  onClick={toggleFavorite}
                  className={`w-full flex items-center justify-center gap-2 font-semibold py-3 px-4 rounded-lg transition-all shadow-md hover:shadow-lg no-print ${
                    isFavorite 
                      ? 'bg-red-500 hover:bg-red-600 text-white' 
                      : 'bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white'
                  }`}
                >
                  <svg className="w-5 h-5" fill={isFavorite ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                  {isFavorite ? 'Saved' : 'Save Recipe'}
                </button>
                <button 
                  onClick={handleShare}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white font-semibold py-3 px-4 rounded-lg transition-all shadow-md hover:shadow-lg no-print"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                  </svg>
                  Share Recipe
                </button>
                <button 
                  onClick={handlePrint}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 text-white font-semibold py-3 px-4 rounded-lg transition-all shadow-md hover:shadow-lg no-print"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                  </svg>
                  Print Recipe
                </button>
              </div>
            </div>

            {/* Edit Button - Only for owner */}
            {isOwner() && (
              <div className="bg-gradient-to-br from-orange-500 to-amber-500 rounded-xl shadow-lg p-6 text-white no-print">
                <h3 className="text-xl font-bold mb-2">Your Recipe</h3>
                <p className="text-orange-100 text-sm mb-4">Edit this recipe to make changes</p>
                <Link
                  to={`/edit/${recipe._id}`}
                  className="flex items-center justify-center gap-2 bg-white text-orange-600 font-bold py-3 px-4 rounded-lg hover:bg-orange-50 transition-colors shadow-md"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  Edit Recipe
                </Link>
              </div>
            )}

            {/* Tags Section */}
            {recipe.tags && recipe.tags.length > 0 && (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                  </svg>
                  Recipe Tags
                </h3>
                <div className="flex flex-wrap gap-2">
                  {recipe.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-4 py-2 bg-gradient-to-r from-orange-50 to-amber-50 text-orange-700 text-sm font-semibold rounded-full border-2 border-orange-200 hover:shadow-md transition-shadow"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Chef Info */}
            {recipe.createdBy && (
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl shadow-lg p-6 border-2 border-orange-200">
                <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
                  <svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  Recipe by
                </h3>
                <div className="space-y-2">
                  <p className="text-orange-700 font-bold text-lg">
                    {recipe.createdBy.name}
                  </p>
                  <p className="text-gray-600 text-sm">
                    {recipe.createdBy.email}
                  </p>
                </div>
              </div>
            )}

            {/* Creation Date */}
            {recipe.createdAt && (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
                  <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  Created On
                </h3>
                <p className="text-gray-700 font-medium">
                  {formatDate(recipe.createdAt)}
                </p>
                {recipe.updatedAt && recipe.updatedAt !== recipe.createdAt && (
                  <p className="text-gray-500 text-sm mt-2">
                    Updated: {formatDate(recipe.updatedAt)}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Print Styles */}
      <style>{`
        @media print {
          .no-print {
            display: none !important;
          }
          body {
            background: white !important;
          }
        }
      `}</style>
    </div>
  );
};

export default RecipeDetail;