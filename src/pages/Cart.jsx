import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Toast from "../components/Toast";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ShoppingBag, 
  Trash2, 
  Plus, 
  Minus, 
  ArrowRight, 
  Tag, 
  ShieldCheck, 
  ArrowLeft,
  CheckCircle2
} from "lucide-react";

function Cart() {
  const { 
    cartItems, 
    removeFromCart, 
    updateQuantity, 
    clearCart, 
    cartSubtotal,
    showToastNotification 
  } = useContext(CartContext);
  
  const [couponCode, setCouponCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);
  const [appliedCoupon, setAppliedCoupon] = useState("");
  const navigate = useNavigate();

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const code = couponCode.trim().toUpperCase();
    
    if (code === "SAVE20") {
      setDiscountPercent(20);
      setAppliedCoupon("SAVE20 (20% OFF)");
      showToastNotification("Promo code 'SAVE20' applied! 🎉", "success");
    } else if (code === "BUYKART10") {
      setDiscountPercent(10);
      setAppliedCoupon("BUYKART10 (10% OFF)");
      showToastNotification("Promo code 'BUYKART10' applied! 🎉", "success");
    } else {
      showToastNotification("Invalid promo code. Try 'SAVE20' or 'BUYKART10'", "warning");
    }
  };

  const safeSubtotal = Number(cartSubtotal) || 0;
  const discountAmount = (safeSubtotal * discountPercent) / 100;
  const shippingFee = safeSubtotal > 50 || cartItems.length === 0 ? 0 : 9.99;
  const estimatedTax = (safeSubtotal - discountAmount) * 0.08;
  const finalTotal = Math.max(0, safeSubtotal - discountAmount + shippingFee + estimatedTax);

  const handleProceedToCheckout = () => {
    // Navigates to checkout while passing current cart calculations state
    navigate("/checkout", { 
      state: { 
        discountPercent, 
        discountAmount, 
        shippingFee, 
        estimatedTax, 
        finalTotal 
      } 
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col justify-between selection:bg-indigo-500 selection:text-white">
      <Navbar />

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-display tracking-tight flex items-center gap-3 flex-wrap">
              <span>Shopping Cart</span>
              <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200">
                {cartItems.length} Unique Items
              </span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 font-medium">
              Review your items before proceeding to secure express checkout.
            </p>
          </div>

          {cartItems.length > 0 && (
            <button
              onClick={clearCart}
              className="text-xs font-bold text-rose-600 hover:text-rose-700 flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white transition cursor-pointer hover:bg-rose-50"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear Cart</span>
            </button>
          )}
        </div>

        {/* Empty Cart State */}
        {cartItems.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="py-20 flex flex-col items-center justify-center text-center bg-white rounded-3xl p-8 border border-slate-200 max-w-md mx-auto my-12 shadow-xs"
          >
            <div className="w-20 h-20 rounded-3xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-6">
              <ShoppingBag className="w-10 h-10" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 font-display">Your cart is currently empty</h2>
            <p className="text-sm text-slate-500 mt-2 font-medium">
              Looks like you haven't added any items to your shopping cart yet.
            </p>
            <Link
              to="/"
              className="mt-8 px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-sm shadow-lg shadow-indigo-500/20 hover:scale-105 transition flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Explore Products</span>
            </Link>
          </motion.div>
        ) : (
          /* Cart Grid Content */
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            
            {/* Cart Items List Column */}
            <div className="lg:col-span-8 space-y-4">
              <AnimatePresence>
                {cartItems.map((item) => {
                  const price = Number(item.price) || 0;
                  const itemTotal = price * item.quantity;

                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -30 }}
                      transition={{ duration: 0.2 }}
                      className="bg-white rounded-3xl p-5 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xs"
                    >
                      {/* Product Image & Info */}
                      <div className="flex items-center gap-5 w-full sm:w-auto">
                        <div className="w-24 h-24 rounded-2xl bg-slate-50 p-3 flex-shrink-0 flex items-center justify-center border border-slate-100">
                          <img
                            src={item.thumbnail}
                            alt={item.title}
                            className="max-h-full max-w-full object-contain filter drop-shadow-sm"
                          />
                        </div>

                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600">
                            {item.category}
                          </span>
                          <Link to={`/product/${item.id}`}>
                            <h3 className="text-base font-bold text-slate-900 font-display hover:text-indigo-600 transition line-clamp-1">
                              {item.title}
                            </h3>
                          </Link>
                          <span className="text-xs text-slate-500 mt-1 block">
                            Unit Price: <strong className="text-slate-700">${price.toFixed(2)}</strong>
                          </span>
                        </div>
                      </div>

                      {/* Controls Row: Quantity & Remove & Total */}
                      <div className="flex items-center justify-between sm:justify-end gap-5 w-full sm:w-auto border-t sm:border-t-0 border-slate-100 pt-4 sm:pt-0">
                        {/* Quantity Counter */}
                        <div className="flex items-center gap-1 p-1 rounded-2xl bg-slate-100 border border-slate-200">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className="w-8 h-8 rounded-xl bg-white hover:bg-slate-50 flex items-center justify-center text-slate-600 transition border border-slate-200 cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center font-bold text-sm text-slate-900">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className="w-8 h-8 rounded-xl bg-white hover:bg-slate-50 flex items-center justify-center text-slate-600 transition border border-slate-200 cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Item Total Price */}
                        <div className="text-right min-w-[80px]">
                          <span className="text-lg font-black text-emerald-600 font-display block">
                            ${itemTotal.toFixed(2)}
                          </span>
                        </div>

                        {/* Trash Remove Button */}
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="p-2.5 rounded-xl bg-white text-slate-400 hover:text-rose-600 hover:border-rose-200 transition cursor-pointer border border-slate-200"
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>

              <div className="pt-4 flex justify-between items-center text-xs text-slate-500 font-medium">
                <Link to="/" className="flex items-center gap-2 hover:text-indigo-600 transition">
                  <ArrowLeft className="w-4 h-4" />
                  <span>Continue Shopping</span>
                </Link>
                <span className="text-right">Free Express Shipping on orders over $50</span>
              </div>
            </div>

            {/* Order Summary Sidebar */}
            <div className="lg:col-span-4">
              <div className="bg-white rounded-3xl p-6 border border-slate-200 space-y-6 sticky top-28 shadow-xs">
                <h2 className="text-xl font-bold text-slate-900 font-display border-b border-slate-100 pb-4">
                  Order Summary
                </h2>

                {/* Promo Code Input Form */}
                <form onSubmit={handleApplyCoupon} className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5 text-amber-500" />
                    <span>Have a Promo Code?</span>
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      placeholder="Try 'SAVE20'"
                      className="flex-1 px-3.5 py-2 rounded-xl text-xs placeholder:text-slate-400 uppercase font-bold border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition cursor-pointer"
                    >
                      Apply
                    </button>
                  </div>
                  {appliedCoupon && (
                    <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-bold mt-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{appliedCoupon}</span>
                    </div>
                  )}
                </form>

                {/* Subtotal & Fee Breakdown */}
                <div className="space-y-3 text-xs text-slate-600 border-t border-b border-slate-100 py-4">
                  <div className="flex justify-between">
                    <span className="font-medium">Subtotal</span>
                    <span className="font-bold text-slate-900">${safeSubtotal.toFixed(2)}</span>
                  </div>

                  {discountAmount > 0 && (
                    <div className="flex justify-between text-emerald-600">
                      <span className="font-medium">Promo Discount ({discountPercent}%)</span>
                      <span className="font-bold">-${discountAmount.toFixed(2)}</span>
                    </div>
                  )}

                  <div className="flex justify-between">
                    <span className="font-medium">Shipping Fee</span>
                    <span className="font-bold text-slate-900">
                      {shippingFee === 0 ? <strong className="text-emerald-600 font-bold">FREE</strong> : `$${shippingFee.toFixed(2)}`}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="font-medium">Estimated Tax (8%)</span>
                    <span className="font-bold text-slate-900">${estimatedTax.toFixed(2)}</span>
                  </div>
                </div>

                {/* Final Total */}
                <div className="flex justify-between items-baseline">
                  <div>
                    <span className="text-xs text-slate-500 font-bold uppercase tracking-wider block">
                      Total Amount
                    </span>
                    <span className="text-xs text-slate-400 font-medium">Includes all taxes</span>
                  </div>
                  <span className="text-3xl font-black text-emerald-600 font-display">
                    ${finalTotal.toFixed(2)}
                  </span>
                </div>

                {/* Checkout CTA */}
                <button
                  onClick={handleProceedToCheckout}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 text-white font-extrabold text-sm shadow-xl shadow-indigo-500/20 flex items-center justify-center gap-2 cursor-pointer transition hover:scale-[1.02]"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-5 h-5" />
                </button>

                <div className="flex items-center justify-center gap-4 text-xs text-slate-500 pt-2">
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> 256-Bit SSL Encrypted
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <Toast />
      <Footer />
    </div>
  );
}

export default Cart;