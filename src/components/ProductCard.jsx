import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { motion } from "framer-motion";
import {
  Heart,
  Star,
  ShoppingBag,
  Eye,
  ArrowRight,
  Sparkles,
} from "lucide-react";

function ProductCard({ product, onQuickView }) {
  const { addToCart, toggleWishlist, isWishlisted } = useContext(CartContext);
  const wishlisted = isWishlisted ? isWishlisted(product.id) : false;

  // Calculate original price if discount is present
  const originalPrice = product.discountPercentage
    ? (product.price / (1 - product.discountPercentage / 100)).toFixed(2)
    : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      className="group relative rounded-3xl glass-card overflow-hidden flex flex-col justify-between h-full border border-slate-200 hover:border-indigo-400/50 bg-white shadow-xs"
    >
      {/* Top Image Container */}
      <div className="relative w-full h-44 sm:h-52 lg:h-56 bg-slate-50/90 p-5 overflow-hidden flex items-center justify-center border-b border-slate-100">
        {/* Discount Badge */}
        {product.discountPercentage > 0 && (
          <div className="absolute top-3 left-3 z-10 bg-gradient-to-r from-amber-500 to-rose-500 text-white text-[11px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm flex items-center gap-1">
            <Sparkles className="w-3 h-3 fill-white" />
            <span>{Math.round(product.discountPercentage)}% OFF</span>
          </div>
        )}

        {/* Wishlist Heart Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product);
          }}
          className={`absolute top-3 right-3 z-10 p-2.5 rounded-2xl glass-panel backdrop-blur-md transition-all duration-200 cursor-pointer ${
            wishlisted
              ? "text-rose-500 bg-rose-50 border-rose-200 scale-110"
              : "text-slate-400 hover:text-rose-500 hover:bg-white border-slate-200"
          }`}
          title={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart className={`w-4 h-4 ${wishlisted ? "fill-rose-500" : ""}`} />
        </button>

        {/* Product Image */}
        <Link
          to={`/product/${product.id}`}
          className="w-full h-full flex items-center justify-center"
        >
          <img
            src={product.thumbnail}
            alt={product.title}
            className="max-h-full max-w-full object-contain filter drop-shadow-sm group-hover:scale-110 transition-transform duration-500"
            loading="lazy"
          />
        </Link>

        {/* Quick View Floating Overlay Button */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-y-0 translate-y-2 z-10">
          <button
            onClick={() => onQuickView(product)}
            className="px-4 py-2 rounded-xl bg-white/95 hover:bg-indigo-600 text-slate-800 hover:text-white text-xs font-bold shadow-lg border border-slate-200 flex items-center gap-1.5 backdrop-blur-md cursor-pointer transition"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Quick View</span>
          </button>
        </div>
      </div>

      {/* Product Content Details */}
      <div className="p-3 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Category & Rating Bar */}
          <div className="flex justify-between items-center text-xs mb-2">
            <span className="text-indigo-600 font-bold uppercase tracking-wider text-[10px] bg-indigo-50 px-2.5 py-0.5 rounded-full border border-indigo-100">
              {product.category}
            </span>

            {product.rating && (
              <span className="flex items-center gap-1 text-amber-500 font-bold text-xs">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>{product.rating.toFixed(1)}</span>
              </span>
            )}
          </div>

          {/* Product Title */}
          <Link to={`/product/${product.id}`}>
            <h3 className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-1 font-display mt-1">
              {product.title}
            </h3>
          </Link>

          {/* Product Short Description */}
          <p className="text-xs text-slate-500 line-clamp-2 mt-1.5 font-normal leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Price & Action Row */}
        <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          <div className="flex flex-col">
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-extrabold text-emerald-600 font-display">
                ${product.price}
              </span>
              {originalPrice && (
                <span className="text-xs text-slate-400 line-through">
                  ${originalPrice}
                </span>
              )}
            </div>
            <span className="text-[10px] text-slate-400 font-medium">
              In Stock ({product.stock ?? "Available"})
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => addToCart(product)}
              className="p-2.5 rounded-xl bg-indigo-50 hover:bg-indigo-600 text-indigo-600 hover:text-white border border-indigo-200 transition-all duration-200 cursor-pointer flex items-center justify-center group/btn"
              title="Add to Cart"
            >
              <ShoppingBag className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
            </button>

            <Link
              to={`/buy/${product.id}`}
              className="px-3 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-xs font-bold transition-all duration-200 shadow-md shadow-indigo-500/20 flex items-center gap-1 cursor-pointer"
            >
              <span>Buy</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default ProductCard;