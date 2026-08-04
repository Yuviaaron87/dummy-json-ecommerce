import { useEffect, useState, useContext, useRef } from "react";
import { CartContext } from "../context/CartContext";
import Navbar from "../components/Navbar";
import HeroBanner from "../components/HeroBanner";
import CategoryFilter from "../components/CategoryFilter";
import ProductCard from "../components/ProductCard";
import QuickViewModal from "../components/QuickViewModal";
import Footer from "../components/Footer";
import Toast from "../components/Toast";
import { motion } from "framer-motion";
import { 
  SlidersHorizontal, 
  RefreshCw, 
  X,
  PackageSearch,
  AlertCircle
} from "lucide-react";

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [sortBy, setSortBy] = useState("featured");
  const [maxPriceFilter, setMaxPriceFilter] = useState(2000);
  
  const catalogRef = useRef(null);
  const { searchQuery, selectedCategory, setSearchQuery, setSelectedCategory } = useContext(CartContext);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetch("https://dummyjson.com/products?limit=100", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Failed to fetch products");
        return response.json();
      })
      .then((data) => {
        setProducts(data.products || []);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          console.error("Error fetching products:", err);
          setError("Failed to load products. Please try again.");
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, []);

  const scrollToCatalog = () => {
    catalogRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Filter products based on Category & Search Query & Max Price
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "all" ||
      product.category.toLowerCase().includes(selectedCategory.toLowerCase());

    const query = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !query ||
      product.title.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query) ||
      (product.brand && product.brand.toLowerCase().includes(query)) ||
      product.description.toLowerCase().includes(query);

    const matchesPrice = product.price <= maxPriceFilter;

    return matchesCategory && matchesSearch && matchesPrice;
  });

  // Sort filtered products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "price-low") return a.price - b.price;
    if (sortBy === "price-high") return b.price - a.price;
    if (sortBy === "rating") return b.rating - a.rating;
    if (sortBy === "discount") return (b.discountPercentage || 0) - (a.discountPercentage || 0);
    return 0; // featured
  });

  const clearAllFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setMaxPriceFilter(2000);
    setSortBy("featured");
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col justify-between selection:bg-indigo-500 selection:text-white">
      <Navbar />

      <main className="flex-grow">
        {/* Hero Section */}
        <HeroBanner onExploreClick={scrollToCatalog} />

        {/* Main Product Catalog Section */}
        <div ref={catalogRef} id="trending" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16">
          
          {/* Header Controls Bar */}
          <div className="flex flex-col gap-6 mb-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-display tracking-tight flex items-center gap-3">
                  <span>Explore Catalog</span>
                  <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200">
                    {sortedProducts.length} Products
                  </span>
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1 font-medium">
                  Hand-picked top tier products with real-time customer reviews.
                </p>
              </div>

              {/* Sorting Dropdown */}
              <div className="flex items-center gap-3 self-stretch sm:self-auto w-full sm:w-auto">
                <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-2xl glass-panel text-slate-700 text-xs font-semibold border border-slate-200 bg-white shadow-xs w-full sm:w-auto">
                  <SlidersHorizontal className="w-4 h-4 text-indigo-600" />
                  <span>Sort by:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="bg-white text-slate-900 font-bold outline-none cursor-pointer text-xs flex-1"
                  >
                    <option value="featured">Featured</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                    <option value="discount">Biggest Discount</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Category Filter Pills */}
            <CategoryFilter />

            {/* Active Filter Indicators */}
            {(searchQuery || selectedCategory !== "all" || maxPriceFilter < 2000) && (
              <div className="flex flex-wrap items-center gap-2 p-3.5 rounded-2xl glass-panel border border-indigo-200 bg-indigo-50/40 text-xs">
                <span className="text-slate-600 font-semibold">Active Filters:</span>

                {selectedCategory !== "all" && (
                  <span className="flex items-center gap-1 bg-white text-indigo-700 px-3 py-1 rounded-xl border border-indigo-200 shadow-xs font-semibold">
                    Category: <strong>{selectedCategory}</strong>
                    <button onClick={() => setSelectedCategory("all")} aria-label="Clear category filter">
                      <X className="w-3.5 h-3.5 text-slate-400 hover:text-slate-700 ml-1" />
                    </button>
                  </span>
                )}

                {searchQuery && (
                  <span className="flex items-center gap-1 bg-white text-indigo-700 px-3 py-1 rounded-xl border border-indigo-200 shadow-xs font-semibold">
                    Search: <strong>"{searchQuery}"</strong>
                    <button onClick={() => setSearchQuery("")} aria-label="Clear search filter">
                      <X className="w-3.5 h-3.5 text-slate-400 hover:text-slate-700 ml-1" />
                    </button>
                  </span>
                )}

                <button
                  onClick={clearAllFilters}
                  className="ml-auto text-rose-600 hover:text-rose-700 font-bold flex items-center gap-1 text-xs cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Reset All</span>
                </button>
              </div>
            )}
          </div>

          {/* Error State */}
          {error && (
            <div className="py-12 flex flex-col items-center justify-center text-center bg-rose-50 rounded-3xl p-8 border border-rose-200 max-w-md mx-auto my-8">
              <AlertCircle className="w-10 h-10 text-rose-600 mb-3" />
              <p className="text-sm font-bold text-rose-900">{error}</p>
              <button
                onClick={() => window.location.reload()}
                className="mt-4 px-4 py-2 bg-rose-600 text-white font-bold text-xs rounded-xl shadow-xs"
              >
                Retry
              </button>
            </div>
          )}

          {/* Product Loading State Skeletons */}
          {loading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="h-[380px] rounded-3xl glass-card p-5 flex flex-col justify-between shimmer-loading border border-slate-200 bg-white">
                  <div className="w-full h-48 rounded-2xl bg-slate-200/80" />
                  <div className="space-y-3 mt-4">
                    <div className="h-4 bg-slate-200/90 rounded-lg w-3/4" />
                    <div className="h-3 bg-slate-200/60 rounded-lg w-1/2" />
                    <div className="h-6 bg-slate-200/80 rounded-lg w-1/3 mt-2" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Empty Search/Filter Result */}
          {!loading && !error && sortedProducts.length === 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-20 flex flex-col items-center justify-center text-center glass-card rounded-3xl p-8 border border-slate-200 bg-white max-w-lg mx-auto shadow-sm"
            >
              <div className="w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4">
                <PackageSearch className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 font-display">No products found</h3>
              <p className="text-sm text-slate-500 mt-2 max-w-xs font-medium">
                We couldn't find any items matching your search criteria. Try adjusting your filters.
              </p>
              <button
                onClick={clearAllFilters}
                className="mt-6 px-6 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-xs shadow-md shadow-indigo-500/20 hover:scale-105 transition cursor-pointer"
              >
                Clear Search & Filters
              </button>
            </motion.div>
          )}

          {/* Product Grid */}
          {!loading && !error && sortedProducts.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {sortedProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onQuickView={setQuickViewProduct}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Quick View Dialog */}
      {quickViewProduct && (
        <QuickViewModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
        />
      )}

      {/* Animated Toast Banner */}
      <Toast />

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default Home;