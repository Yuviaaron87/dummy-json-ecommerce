import { useContext, useEffect } from "react";
import { CartContext } from "../context/CartContext";
import { motion } from "framer-motion";
import {
  X,
  Star,
  ShoppingBag,
  Heart,
  ArrowRight,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { Link } from "react-router-dom";

function QuickViewModal({ product, onClose }) {
  const { addToCart, toggleWishlist, isWishlisted } = useContext(CartContext);

  // Close on Escape key press & prevent background scrolling
  useEffect(() => {
    if (!product) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const wishlisted = isWishlisted ? isWishlisted(product.id) : false;

  const originalPrice = product.discountPercentage
    ? (product.price / (1 - product.discountPercentage / 100)).toFixed(2)
    : null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-md"
      />

      {/* Modal Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="relative w-full max-w-4xl bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden z-10 my-auto"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full text-slate-500 hover:text-slate-900 border border-slate-200 bg-white/80 backdrop-blur-md transition cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid md:grid-cols-2 gap-8 p-6 sm:p-8">
          {/* Left Image View */}
          <div className="bg-slate-50 rounded-2xl p-8 flex items-center justify-center border border-slate-100 relative min-h-[260px]">
            <img
              src={product.thumbnail}
              alt={product.title}
              className="max-h-72 object-contain filter drop-shadow-lg"
            />
            {product.discountPercentage > 0 && (
              <span className="absolute top-4 left-4 bg-gradient-to-r from-amber-500 to-rose-500 text-white font-black text-xs px-3 py-1 rounded-full uppercase shadow-xs">
                {Math.round(product.discountPercentage)}% OFF
              </span>
            )}
          </div>

          {/* Right Info View */}
          <div className="flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 text-xs">
                <span className="text-indigo-600 font-bold uppercase tracking-wider bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
                  {product.category}
                </span>
                <span className="text-slate-500">
                  Brand:{" "}
                  <strong className="text-slate-900">
                    {product.brand || "Generic"}
                  </strong>
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display mt-3">
                {product.title}
              </h2>

              <div className="flex items-center gap-4 mt-3">
                {product.rating && (
                  <div className="flex items-center gap-1 text-amber-500 text-sm font-bold">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    <span>{Number(product.rating).toFixed(1)}</span>
                  </div>
                )}
                <span className="text-slate-300">•</span>
                <span className="text-emerald-600 text-xs font-bold">
                  {product.stock ?? "In"} Units in stock
                </span>
              </div>

              <p className="text-sm text-slate-600 mt-4 leading-relaxed line-clamp-4 sm:line-clamp-none">
                {product.description}
              </p>

              <div className="mt-6 flex items-baseline gap-3">
                <span className="text-3xl font-black text-emerald-600 font-display">
                  ${product.price}
                </span>
                {originalPrice && (
                  <span className="text-sm text-slate-400 line-through">
                    ${originalPrice}
                  </span>
                )}
              </div>

              <div className="mt-4 flex items-center gap-4 text-xs text-slate-500">
                <span className="flex items-center gap-1">
                  <Truck className="w-4 h-4 text-indigo-600" /> Express 2-Day
                  Shipping
                </span>
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" /> Verified
                  Warranty
                </span>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center gap-3">
              <button
                onClick={() => addToCart(product)}
                className="flex-1 py-3.5 px-6 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-bold text-sm shadow-md shadow-indigo-500/20 flex items-center justify-center gap-2 cursor-pointer transition"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Cart</span>
              </button>

              <button
                onClick={() => toggleWishlist(product)}
                className={`p-3.5 rounded-2xl border transition cursor-pointer ${
                  wishlisted
                    ? "text-rose-500 border-rose-200 bg-rose-50"
                    : "text-slate-400 border-slate-200 hover:text-slate-900 hover:bg-slate-50"
                }`}
                title={
                  wishlisted ? "Remove from wishlist" : "Add to wishlist"
                }
              >
                <Heart
                  className={`w-5 h-5 ${wishlisted ? "fill-rose-500" : ""}`}
                />
              </button>

              <Link
                to={`/product/${product.id}`}
                onClick={onClose}
                className="py-3.5 px-5 rounded-2xl text-slate-700 hover:text-slate-900 text-sm font-bold flex items-center gap-1.5 border border-slate-200 bg-white hover:bg-slate-50 transition"
              >
                <span>Full Details</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default QuickViewModal;