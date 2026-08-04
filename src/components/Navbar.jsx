import { useContext, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { 
  ShoppingBag, 
  Search, 
  Heart, 
  X, 
  Sparkles, 
  Menu, 
  ArrowRight,
  ShieldCheck,
  Truck,
  Package
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

function Navbar() {
  const { 
    totalCartCount, 
    cartSubtotal, 
    wishlist, 
    orders,
    searchQuery, 
    setSearchQuery 
  } = useContext(CartContext);
  
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    if (location.pathname !== "/") {
      navigate("/");
    }
  };

  const clearSearch = () => {
    setSearchQuery("");
  };

  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-white/85 border-b border-slate-200/80 shadow-xs transition-all duration-300">
      {/* Top Banner Announcement */}
      <div className="bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 text-xs font-medium py-1.5 px-4 border-b border-indigo-100/80">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-slate-600">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-indigo-600 font-semibold">
              <Sparkles className="w-3.5 h-3.5 animate-pulse text-indigo-500" />
              <span>SUMMER SALE: Up to 50% OFF on selected tech & luxury items!</span>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-slate-500 text-xs">
            <span className="flex items-center gap-1">
              <Truck className="w-3.5 h-3.5 text-emerald-600" /> Free Express Shipping over $50
            </span>
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-indigo-600" /> 100% Verified Quality
            </span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative flex items-center justify-center w-11 h-11 rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500 p-0.5 shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full bg-white rounded-[14px] flex items-center justify-center">
                <ShoppingBag className="w-5 h-5 text-indigo-600 group-hover:rotate-12 transition-transform duration-300" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-extrabold tracking-tight text-slate-900 font-display flex items-center gap-1">
                Buy<span className="gradient-text">Kart</span>
              </span>
              <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold -mt-1">
                Premium Store
              </span>
            </div>
          </Link>

          {/* Search Bar (Laptop & Tablet view) */}
          <div className="flex-1 max-w-xl hidden md:block">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder="Search premium products, brands, categories..."
                className="w-full pl-11 pr-10 py-2.5 rounded-2xl glass-input text-sm placeholder:text-slate-400 focus:ring-2 focus:ring-indigo-500/30"
              />
              {searchQuery && (
                <button
                  onClick={clearSearch}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Nav Icons / Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* My Orders Button */}
            <Link 
              to="/orders"
              className="relative p-2.5 rounded-xl glass-panel text-slate-700 hover:text-indigo-600 hover:border-indigo-300 transition duration-200 group flex items-center gap-1.5"
              title="My Orders"
            >
              <Package className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
              <span className="hidden lg:inline text-xs font-bold text-slate-700">Orders</span>
              {orders.length > 0 && (
                <span className="bg-indigo-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {orders.length}
                </span>
              )}
            </Link>

            {/* Wishlist */}
            <Link 
              to="/" 
              className="relative p-2.5 rounded-xl glass-panel text-slate-700 hover:text-rose-600 hover:border-rose-300 transition duration-200 group"
              title="Wishlist"
            >
              <Heart className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-gradient-to-r from-rose-500 to-pink-500 text-white text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-md animate-pulse">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Cart Link */}
            <Link to="/cart">
              <motion.div
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-3 px-3.5 sm:px-4 py-2.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white shadow-md shadow-indigo-500/20 border border-indigo-400/30 cursor-pointer"
              >
                <div className="relative">
                  <ShoppingBag className="w-5 h-5" />
                  <AnimatePresence mode="wait">
                    {totalCartCount > 0 && (
                      <motion.span
                        key={totalCartCount}
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.5, opacity: 0 }}
                        className="absolute -top-2.5 -right-2.5 bg-amber-400 text-slate-950 font-black text-xs w-5 h-5 rounded-full flex items-center justify-center border-2 border-white shadow"
                      >
                        {totalCartCount}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>

                <div className="hidden sm:flex flex-col text-left">
                  <span className="text-[10px] uppercase tracking-wider text-indigo-100 font-semibold leading-none">
                    Cart Total
                  </span>
                  <span className="text-sm font-bold leading-none mt-1 font-display">
                    ${cartSubtotal.toFixed(2)}
                  </span>
                </div>
              </motion.div>
            </Link>

            {/* Mobile Toggle Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2.5 rounded-xl glass-panel md:hidden text-slate-700 hover:text-slate-900 border-slate-200"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Search & Navigation Drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden pb-5 pt-2 border-t border-slate-200"
            >
              <div className="relative mt-2">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={handleSearchChange}
                  placeholder="Search products, brands, categories..."
                  className="w-full pl-11 pr-10 py-2.5 rounded-xl glass-input text-sm placeholder:text-slate-400 bg-white"
                />
                {searchQuery && (
                  <button
                    onClick={clearSearch}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-slate-400"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="flex flex-col gap-2 mt-4">
                <Link
                  to="/"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-slate-700 hover:bg-slate-100 flex items-center justify-between text-sm font-semibold"
                >
                  Home & Catalog
                  <ArrowRight className="w-4 h-4 text-slate-400" />
                </Link>
                <Link
                  to="/orders"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-slate-700 hover:bg-slate-100 flex items-center justify-between text-sm font-semibold"
                >
                  My Orders ({orders.length})
                  <ArrowRight className="w-4 h-4 text-slate-400" />
                </Link>
                <Link
                  to="/cart"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-slate-700 hover:bg-slate-100 flex items-center justify-between text-sm font-semibold"
                >
                  Shopping Cart ({totalCartCount})
                  <ArrowRight className="w-4 h-4 text-slate-400" />
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

export default Navbar;