import { useEffect, useState, useContext } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Toast from "../components/Toast";
import ProductCard from "../components/ProductCard";
import { CartContext } from "../context/CartContext";
import { motion } from "framer-motion";
import { 
  ArrowLeft, 
  Star, 
  ShoppingBag, 
  Heart, 
  Truck, 
  ShieldCheck, 
  RefreshCcw, 
  Sparkles,
  Plus,
  Minus,
  Check,
  Package,
  Clock,
  Share2
} from "lucide-react";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [selectedImage, setSelectedImage] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("overview");
  const [loading, setLoading] = useState(true);

  const { addToCart, toggleWishlist, isWishlisted, showToastNotification } = useContext(CartContext);

  useEffect(() => {
    setLoading(true);
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setSelectedImage(data.thumbnail);
        setLoading(false);

        // Fetch related category items
        if (data.category) {
          fetch(`https://dummyjson.com/products/category/${data.category}?limit=5`)
            .then((r) => r.json())
            .then((catData) => {
              setRelatedProducts((catData.products || []).filter((p) => p.id !== data.id));
            })
            .catch(() => {});
        }
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col justify-between">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 py-20 w-full">
          <div className="animate-pulse flex flex-col md:flex-row gap-12">
            <div className="w-full md:w-1/2 h-[450px] bg-slate-200 rounded-3xl" />
            <div className="w-full md:w-1/2 space-y-4">
              <div className="h-8 bg-slate-200 rounded-xl w-3/4" />
              <div className="h-4 bg-slate-200 rounded-xl w-1/3" />
              <div className="h-20 bg-slate-200 rounded-2xl w-full" />
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col justify-between">
        <Navbar />
        <div className="max-w-md mx-auto my-auto text-center p-8 glass-card rounded-3xl my-20 bg-white border border-slate-200">
          <h2 className="text-2xl font-bold text-slate-900 font-display">Product Not Found</h2>
          <Link to="/" className="mt-4 inline-block px-6 py-3 rounded-xl bg-indigo-600 text-white font-bold text-xs hover:bg-indigo-500 transition">
            Return to Store
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const wishlisted = isWishlisted(product.id);
  const images = product.images && product.images.length > 0 ? product.images : [product.thumbnail];
  const originalPrice = product.discountPercentage
    ? (product.price / (1 - product.discountPercentage / 100)).toFixed(2)
    : null;

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToastNotification("Product link copied to clipboard! 📋", "info");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col justify-between selection:bg-indigo-500 selection:text-white">
      <Navbar />

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {/* Breadcrumb Navigation */}
        <div className="flex items-center justify-between gap-4 mb-8 text-xs text-slate-500">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl glass-panel text-slate-700 hover:text-indigo-600 hover:border-indigo-200 transition bg-white border border-slate-200"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="font-semibold">Back to Products</span>
          </button>

          <div className="hidden sm:flex items-center gap-2 font-medium">
            <Link to="/" className="hover:text-indigo-600 transition">Home</Link>
            <span>/</span>
            <span className="capitalize">{product.category}</span>
            <span>/</span>
            <span className="text-slate-900 font-semibold truncate max-w-[200px]">{product.title}</span>
          </div>

          <button
            onClick={handleShare}
            className="p-2 rounded-xl glass-panel text-slate-500 hover:text-slate-900 bg-white border border-slate-200 transition"
            title="Share Product"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>

        {/* Product Details Main Grid */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          {/* Left Column: Image Gallery */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            <div className="relative w-full h-[360px] sm:h-[480px] bg-white rounded-3xl p-8 border border-slate-200 flex items-center justify-center overflow-hidden group shadow-xs">
              {/* Discount Tag */}
              {product.discountPercentage > 0 && (
                <div className="absolute top-4 left-4 z-10 bg-gradient-to-r from-amber-500 to-rose-500 text-white font-black text-xs px-3 py-1 rounded-full uppercase tracking-wider shadow-sm flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 fill-white" />
                  <span>{Math.round(product.discountPercentage)}% OFF</span>
                </div>
              )}

              <img
                src={selectedImage}
                alt={product.title}
                className="max-h-full max-w-full object-contain filter drop-shadow-md transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            {/* Image Thumbnails Carousel */}
            {images.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto no-scrollbar py-2">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(img)}
                    className={`relative w-20 h-20 rounded-2xl bg-white p-2 border transition-all flex-shrink-0 cursor-pointer overflow-hidden ${
                      selectedImage === img
                        ? "border-indigo-500 ring-2 ring-indigo-500/30 scale-105 shadow-sm"
                        : "border-slate-200 opacity-60 hover:opacity-100 hover:border-slate-300"
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-contain" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Product Information & Purchase Controls */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              {/* Brand & Category Pill */}
              <div className="flex items-center gap-3 text-xs mb-3 flex-wrap">
                <span className="text-indigo-700 font-bold uppercase tracking-wider bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200">
                  {product.category}
                </span>
                {product.brand && (
                  <span className="text-slate-500 font-medium">
                    Brand: <strong className="text-slate-900">{product.brand}</strong>
                  </span>
                )}
              </div>

              {/* Title */}
              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-display tracking-tight leading-tight">
                {product.title}
              </h1>

              {/* Rating & Reviews */}
              <div className="flex items-center gap-4 mt-4">
                <div className="flex items-center gap-1.5 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full text-amber-600 font-bold text-sm">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span>{product.rating}</span>
                </div>
                <span className="text-slate-300 text-xs">•</span>
                <span className="text-slate-500 text-xs font-medium">128 Verified Buyer Reviews</span>
              </div>

              {/* Price & Savings */}
              <div className="mt-6 p-5 rounded-2xl glass-panel border border-slate-200 bg-white flex items-center justify-between shadow-xs">
                <div>
                  <div className="flex items-baseline gap-3">
                    <span className="text-4xl font-black text-emerald-600 font-display">
                      ${product.price}
                    </span>
                    {originalPrice && (
                      <span className="text-lg text-slate-400 line-through">
                        ${originalPrice}
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-emerald-600 font-bold mt-1 block">
                    You save ${(originalPrice ? (originalPrice - product.price).toFixed(2) : 0)}!
                  </span>
                </div>

                <div className="text-right">
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                    <Clock className="w-3.5 h-3.5" /> Flash Deal
                  </span>
                  <span className="text-[10px] text-slate-500 block mt-1 font-medium">
                    {product.stock} items remaining
                  </span>
                </div>
              </div>

              {/* Quantity Selector */}
              <div className="mt-6 flex items-center gap-4">
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Quantity:
                </span>
                <div className="flex items-center gap-1 p-1 rounded-2xl glass-panel border border-slate-200 bg-white">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 transition cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-10 text-center font-bold text-sm text-slate-900">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 transition cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Main Purchase Action Buttons */}
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => addToCart(product, quantity)}
                  className="flex-1 py-4 px-6 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-lg shadow-indigo-500/20 flex items-center justify-center gap-2 cursor-pointer transition hover:scale-[1.02]"
                >
                  <ShoppingBag className="w-5 h-5" />
                  <span>Add {quantity} to Cart</span>
                </button>

                <Link
                  to={`/buy/${product.id}`}
                  className="flex-1 py-4 px-6 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-sm shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 transition hover:scale-[1.02]"
                >
                  <span>Buy Now</span>
                </Link>

                <button
                  onClick={() => toggleWishlist(product)}
                  className={`p-4 rounded-2xl border transition flex items-center justify-center cursor-pointer ${
                    wishlisted
                      ? "text-rose-500 border-rose-200 bg-rose-50"
                      : "text-slate-400 border-slate-200 hover:text-slate-700 hover:bg-slate-50"
                  }`}
                  title="Wishlist"
                >
                  <Heart className={`w-5 h-5 ${wishlisted ? "fill-rose-500" : ""}`} />
                </button>
              </div>

              {/* Guarantees */}
              <div className="mt-8 grid grid-cols-3 gap-3 border-t border-slate-200 pt-6 text-center text-xs text-slate-600">
                <div className="flex flex-col items-center gap-1.5 p-2 rounded-xl glass-panel bg-white border border-slate-100">
                  <Truck className="w-4 h-4 text-indigo-600" />
                  <span className="font-semibold">Express Shipping</span>
                </div>
                <div className="flex flex-col items-center gap-1.5 p-2 rounded-xl glass-panel bg-white border border-slate-100">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span className="font-semibold">2-Yr Warranty</span>
                </div>
                <div className="flex flex-col items-center gap-1.5 p-2 rounded-xl glass-panel bg-white border border-slate-100">
                  <RefreshCcw className="w-4 h-4 text-amber-600" />
                  <span className="font-semibold">Free 30D Return</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabbed Info Section */}
        <div className="mt-16 pt-12 border-t border-slate-200">
          <div className="flex items-center gap-3 border-b border-slate-200 pb-4 overflow-x-auto no-scrollbar">
            {["overview", "specifications", "reviews"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2.5 rounded-2xl text-xs font-bold capitalize transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === tab
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/20"
                    : "text-slate-600 hover:text-slate-900 glass-panel bg-white border border-slate-200"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="py-8">
            {activeTab === "overview" && (
              <div className="space-y-4 max-w-3xl">
                <h3 className="text-xl font-bold text-slate-900 font-display">Product Overview</h3>
                <p className="text-slate-600 leading-relaxed text-sm">
                  {product.description}
                </p>
                <div className="grid sm:grid-cols-2 gap-4 mt-6">
                  <div className="p-4 rounded-2xl glass-panel bg-white border border-slate-100 shadow-xs">
                    <span className="text-xs text-slate-400 font-bold uppercase">Return Policy</span>
                    <p className="text-sm font-semibold text-slate-800 mt-1">{product.returnPolicy || "30 days easy return policy"}</p>
                  </div>
                  <div className="p-4 rounded-2xl glass-panel bg-white border border-slate-100 shadow-xs">
                    <span className="text-xs text-slate-400 font-bold uppercase">Shipping Info</span>
                    <p className="text-sm font-semibold text-slate-800 mt-1">{product.shippingInformation || "Ships in 1-2 business days"}</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "specifications" && (
              <div className="max-w-2xl">
                <h3 className="text-xl font-bold text-slate-900 font-display mb-4">Technical Details</h3>
                <div className="divide-y divide-slate-100 rounded-2xl bg-white overflow-hidden border border-slate-200 shadow-xs">
                  <div className="flex justify-between p-4 text-xs">
                    <span className="text-slate-500 font-semibold">Brand</span>
                    <span className="font-bold text-slate-900">{product.brand || "Standard"}</span>
                  </div>
                  <div className="flex justify-between p-4 text-xs">
                    <span className="text-slate-500 font-semibold">Category</span>
                    <span className="font-bold text-slate-900 capitalize">{product.category}</span>
                  </div>
                  <div className="flex justify-between p-4 text-xs">
                    <span className="text-slate-500 font-semibold">Warranty</span>
                    <span className="font-bold text-slate-900">{product.warrantyInformation || "1 Year Manufacturer"}</span>
                  </div>
                  <div className="flex justify-between p-4 text-xs">
                    <span className="text-slate-500 font-semibold">Stock Status</span>
                    <span className="font-bold text-emerald-600">{product.availabilityStatus || "In Stock"}</span>
                  </div>
                  <div className="flex justify-between p-4 text-xs">
                    <span className="text-slate-500 font-semibold">SKU</span>
                    <span className="font-bold text-slate-900">{product.sku || `BK-${product.id}-99`}</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "reviews" && (
              <div className="max-w-3xl space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-slate-900 font-display">Customer Feedback</h3>
                  <span className="text-xs text-amber-700 font-bold bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                    {product.rating} out of 5 Stars
                  </span>
                </div>

                {product.reviews && product.reviews.length > 0 ? (
                  <div className="space-y-4">
                    {product.reviews.map((rev, idx) => (
                      <div key={idx} className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-bold text-slate-900 text-sm">{rev.reviewerName}</span>
                          <div className="flex text-amber-400">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className={`w-3.5 h-3.5 ${i < rev.rating ? "fill-amber-400 text-amber-400" : "text-slate-200"}`} />
                            ))}
                          </div>
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed">{rev.comment}</p>
                        <span className="text-[10px] text-slate-400 mt-2 block font-medium">{new Date(rev.date).toLocaleDateString()}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-500 font-medium">No customer reviews posted yet for this product.</p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Related Products Recommendations */}
        {relatedProducts.length > 0 && (
          <div className="mt-16 pt-12 border-t border-slate-200">
            <h3 className="text-2xl font-bold text-slate-900 font-display mb-6">
              You Might Also Like
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              {relatedProducts.slice(0, 4).map((item) => (
                <ProductCard key={item.id} product={item} onQuickView={() => {}} />
              ))}
            </div>
          </div>
        )}
      </main>

      <Toast />
      <Footer />
    </div>
  );
}

export default ProductDetails;