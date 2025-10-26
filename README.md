# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
# 🍴 Recipe App - Frontend

A modern, full-featured recipe sharing platform built with React, Tailwind CSS, and Vite.

## ✨ Features

### Authentication
- ✅ Secure login/register with JWT
- ✅ Password strength indicator
- ✅ Show/hide password toggle
- ✅ Protected routes
- ✅ Remember me functionality
- ✅ Multi-tab session sync

### Recipe Management
- ✅ Create, read, update, delete recipes
- ✅ Image upload with preview
- ✅ Dynamic ingredient list
- ✅ Step-by-step instructions
- ✅ Rich recipe metadata (cuisine, difficulty, servings, time)
- ✅ Tags for categorization

### Discovery & Search
- ✅ Advanced search functionality
- ✅ Filter by cuisine, type, difficulty
- ✅ Sort by newest, title, cooking time
- ✅ Tag-based discovery
- ✅ Beautiful recipe cards with animations

### User Features
- ✅ Personal profile with recipe statistics
- ✅ Favorite recipes (backend + localStorage)
- ✅ User's recipe collection
- ✅ Share recipes (Web Share API)
- ✅ Print-friendly recipe view

### UI/UX
- ✅ Modern gradient designs
- ✅ Smooth animations (GSAP)
- ✅ Responsive mobile menu
- ✅ Loading states everywhere
- ✅ Empty states with helpful CTAs
- ✅ Intersection Observer animations
- ✅ Active link highlighting

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- Backend API running on port 5000

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Setup environment variables**
```bash
cp .env.example .env
```

Edit `.env` and set your backend URL:
```env
VITE_API_URL=http://localhost:5000
```

4. **Start development server**
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
src/
├── api/
│   └── api.js              # API functions & axios config
├── components/
│   ├── Navbar.jsx          # Navigation with mobile menu
│   ├── Footer.jsx          # Footer with social links
│   ├── RecipeCard.jsx      # Recipe display card
│   ├── RecipeForm.jsx      # Create/edit recipe form
│   ├── SearchBar.jsx       # Search component
│   ├── LandingHero.jsx     # Hero section
│   ├── MarqueeText.jsx     # Animated text banner
│   └── MarqueeText.css     # Marquee animations
├── context/
│   └── AuthContext.jsx     # Authentication state management
├── pages/
│   ├── Login.jsx           # Login page
│   ├── Register.jsx        # Registration page
│   ├── LandingPage.jsx     # Home/landing page
│   ├── Home.jsx            # Recipe listing with search
│   ├── AllRecipes.jsx      # All recipes view
│   ├── RecipeDetail.jsx    # Single recipe view
│   ├── Profile.jsx         # User's recipes
│   ├── EditRecipe.jsx      # Edit recipe page
│   ├── Favorites.jsx       # Favorite recipes
│   └── Categories.jsx      # Filter & browse recipes
├── App.jsx                 # Main app with routes
└── main.jsx               # React entry point
```

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API URL | `http://localhost:5000` |
| `VITE_APP_NAME` | Application name | `Food Recipes` |
| `VITE_APP_VERSION` | App version | `1.0.0` |

### API Endpoints Used

- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `GET /api/recipes/all` - Get all recipes
- `GET /api/recipes/:id` - Get single recipe
- `POST /api/recipes` - Create recipe
- `PUT /api/recipes/:id` - Update recipe
- `DELETE /api/recipes/:id` - Delete recipe
- `GET /api/recipes/user/me` - Get user's recipes
- `GET /api/recipes/search?q=query` - Search recipes
- `POST /api/favorites/:id` - Add to favorites
- `DELETE /api/favorites/:id` - Remove from favorites
- `GET /api/favorites` - Get user favorites

## 🎨 Styling

- **Tailwind CSS** for utility-first styling
- **Custom gradients** for modern look
- **GSAP** for smooth animations
- **Responsive design** for all screen sizes

## 🐛 Bugs Fixed

### Critical Fixes
- ✅ Removed all `alert()` and `window.confirm()` - replaced with inline UI
- ✅ Fixed localStorage direct access - now uses AuthContext
- ✅ Added protected routes with
