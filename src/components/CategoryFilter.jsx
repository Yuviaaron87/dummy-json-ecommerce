import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { motion } from "framer-motion";
import { 
  Sparkles, 
  Smartphone, 
  Laptop, 
  Sparkle, 
  Armchair, 
  ShoppingBag, 
  Home, 
  Glasses, 
  Utensils, 
  Shirt,
  Check
} from "lucide-react";

const CATEGORIES = [
  { id: "all", label: "All Items", icon: Sparkles },
  { id: "beauty", label: "Beauty", icon: Sparkle },
  { id: "fragrances", label: "Fragrances", icon: ShoppingBag },
  { id: "furniture", label: "Furniture", icon: Armchair },
  { id: "groceries", label: "Groceries", icon: Utensils },
  { id: "home-decoration", label: "Home Decor", icon: Home },
  { id: "kitchen-accessories", label: "Kitchen", icon: Utensils },
  { id: "laptops", label: "Laptops", icon: Laptop },
  { id: "smartphones", label: "Smartphones", icon: Smartphone },
  { id: "sunglasses", label: "Sunglasses", icon: Glasses },
  { id: "tops", label: "Apparel", icon: Shirt },
];

function CategoryFilter() {
  const { selectedCategory, setSelectedCategory } = useContext(CartContext);

  return (
    <div className="w-full overflow-x-auto no-scrollbar py-4 scroll-smooth">
      <div className="flex items-center gap-3 min-w-max px-2">
        {CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          const isActive = selectedCategory === cat.id;

          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className="relative px-4 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-2 transition-all duration-300 cursor-pointer select-none"
            >
              {/* Animated active background pill */}
              {isActive && (
                <motion.div
                  layoutId="activeCategoryPill"
                  className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-violet-600 rounded-2xl shadow-md shadow-indigo-500/20 border border-indigo-400/40 z-0"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}

              {/* Inactive glass background */}
              {!isActive && (
                <div className="absolute inset-0 glass-panel rounded-2xl border border-slate-200 hover:border-slate-300 transition z-0 bg-white" />
              )}

              <span className={`relative z-10 flex items-center gap-2 ${isActive ? "text-white" : "text-slate-600 hover:text-slate-900"}`}>
                <Icon className={`w-4 h-4 ${isActive ? "text-amber-300 animate-bounce" : "text-slate-400"}`} />
                <span>{cat.label}</span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default CategoryFilter;
