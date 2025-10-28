// components/Navbar.jsx
import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setIsMobileMenuOpen(false);
    navigate("/login");
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  const navLinkClass = (path) => {
    return `px-3 py-2 rounded-lg transition-all duration-200 font-medium ${
      isActive(path)
        ? "bg-orange-500 text-white shadow-lg"
        : "text-gray-200 hover:text-white hover:bg-white/10"
    }`;
  };

  const mobileNavLinkClass = (path) => {
    return `block px-4 py-3 rounded-lg transition-all duration-200 font-medium ${
      isActive(path)
        ? "bg-orange-500 text-white"
        : "text-gray-700 hover:bg-gray-100"
    }`;
  };

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <nav className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700 text-white shadow-xl sticky top-0 z-50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link
            to="/"
            onClick={closeMobileMenu}
            className="flex items-center gap-2 text-2xl font-bold tracking-wide hover:text-orange-400 transition-colors duration-300 group">
            <span className="text-3xl group-hover:scale-110 transition-transform">
              🍴
            </span>
            <span className="hidden sm:inline">Food Recipes</span>
            <span className="sm:hidden">Recipes</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-2">
            <Link to="/" className={navLinkClass("/")}>
              Home
            </Link>
            <Link to="/allrecipe" className={navLinkClass("/allrecipe")}>
              All Recipes
            </Link>
            <Link to="/categories" className={navLinkClass("/categories")}>
              Categories
            </Link>
            <Link to="/favorites" className={navLinkClass("/favorites")}>
              Favorites
            </Link>
            <Link
              to="/compare"
              className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg font-semibold transition">
              Compare (
              {JSON.parse(localStorage.getItem("compareList"))?.length || 0})
            </Link>

            {isAuthenticated ? (
              <>
                <Link
                  to="/profile"
                  className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-all duration-200 font-medium shadow-md hover:shadow-lg">
                  My Recipes
                </Link>
                <Link
                  to="/addrecipe"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-all duration-200 font-medium shadow-md hover:shadow-lg flex items-center gap-1">
                  <span className="text-lg">+</span> Add Recipe
                </Link>
                <div className="flex items-center gap-3 ml-2 pl-3 border-l border-gray-600">
                  <div className="hidden lg:flex items-center gap-2 bg-white/10 px-3 py-2 rounded-lg">
                    <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-amber-500 rounded-full flex items-center justify-center font-bold text-sm">
                      {user?.name?.charAt(0).toUpperCase() || "U"}
                    </div>
                    <span className="text-sm font-medium">
                      {user?.name || "User"}
                    </span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg transition-all duration-200 font-medium shadow-md hover:shadow-lg">
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-all duration-200 font-medium shadow-md hover:shadow-lg">
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg transition-all duration-200 font-medium shadow-md hover:shadow-lg">
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-white/10 transition-colors"
            aria-label="Toggle menu">
            {isMobileMenuOpen ? (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-700">
            <div className="space-y-2">
              {isAuthenticated && (
                <div className="flex items-center gap-3 px-4 py-3 mb-3 bg-white/10 rounded-lg">
                  <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-amber-500 rounded-full flex items-center justify-center font-bold">
                    {user?.name?.charAt(0).toUpperCase() || "U"}
                  </div>
                  <div>
                    <p className="font-semibold text-sm">
                      {user?.name || "User"}
                    </p>
                    <p className="text-xs text-gray-300">{user?.email || ""}</p>
                  </div>
                </div>
              )}

              <Link
                to="/"
                onClick={closeMobileMenu}
                className={mobileNavLinkClass("/")}>
                🏠 Home
              </Link>
              <Link
                to="/allrecipe"
                onClick={closeMobileMenu}
                className={mobileNavLinkClass("/allrecipe")}>
                📖 All Recipes
              </Link>
              <Link
                to="/categories"
                onClick={closeMobileMenu}
                className={mobileNavLinkClass("/categories")}>
                🏷️ Categories
              </Link>
              <Link
                to="/favorites"
                onClick={closeMobileMenu}
                className={mobileNavLinkClass("/favorites")}>
                ❤️ Favorites
              </Link>

              {isAuthenticated ? (
                <>
                  <Link
                    to="/profile"
                    onClick={closeMobileMenu}
                    className="block bg-purple-600 hover:bg-purple-700 text-white px-4 py-3 rounded-lg transition-all font-medium">
                    👤 My Recipes
                  </Link>
                  <Link
                    to="/addrecipe"
                    onClick={closeMobileMenu}
                    className="block bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-lg transition-all font-medium">
                    ➕ Add Recipe
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left bg-red-600 hover:bg-red-700 text-white px-4 py-3 rounded-lg transition-all font-medium">
                    🚪 Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={closeMobileMenu}
                    className="block bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-lg transition-all font-medium">
                    🔐 Login
                  </Link>
                  <Link
                    to="/register"
                    onClick={closeMobileMenu}
                    className="block bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-3 rounded-lg transition-all font-medium">
                    ✨ Register
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
