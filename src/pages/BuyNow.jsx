import { useEffect, useState, useContext } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Toast from "../components/Toast";
import { CartContext } from "../context/CartContext";
import confetti from "canvas-confetti";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ShieldCheck, 
  CreditCard, 
  Truck, 
  CheckCircle2, 
  ArrowLeft, 
  Sparkles, 
  Lock, 
  PackageCheck,
  Building,
  User,
  MapPin,
  Phone,
  Package
} from "lucide-react";

function BuyNow() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { cartItems, placeOrder, showToastNotification } = useContext(CartContext);
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [isOrdered, setIsOrdered] = useState(false);
  const [orderId, setOrderId] = useState("");

  const [formData, setFormData] = useState({
    fullName: "Alex Johnson",
    email: "alex.johnson@example.com",
    address: "742 Evergreen Terrace",
    city: "Springfield",
    zipCode: "97477",
    cardNumber: "•••• •••• •••• 4242",
    expDate: "12/28",
    cvv: "888"
  });

  useEffect(() => {
    setLoading(true);
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, [id]);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Calculate order total
  const checkoutItems = product ? [{ ...product, quantity: 1 }] : cartItems;
  const subtotal = checkoutItems.reduce((acc, i) => acc + i.price * (i.quantity || 1), 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    const generatedId = "ORD-" + Math.floor(100000 + Math.random() * 900000);
    setOrderId(generatedId);
    
    // Save order to CartContext / localStorage
    const newOrder = {
      id: generatedId,
      date: new Date().toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      }),
      items: checkoutItems,
      subtotal,
      tax,
      total,
      shippingAddress: formData,
      paymentMethod,
      status: "In Transit 🚚",
      estimatedDelivery: "2 Business Days"
    };

    placeOrder(newOrder);
    setIsOrdered(true);

    // Trigger celebratory confetti burst!
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 }
    });

    showToastNotification("🎉 Order successfully placed! Saved to your orders history.", "success");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col justify-between">
        <Navbar />
        <div className="max-w-4xl mx-auto px-4 py-20 w-full text-center">
          <div className="w-12 h-12 rounded-full border-4 border-indigo-500 border-t-transparent animate-spin mx-auto mb-4" />
          <p className="text-slate-500 font-bold">Preparing Express Checkout...</p>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col justify-between selection:bg-indigo-500 selection:text-white">
      <Navbar />

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        {/* Back Link */}
        <div className="mb-6">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-indigo-600 transition cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Previous Page</span>
          </button>
        </div>

        {/* Order Success Celebration View */}
        <AnimatePresence mode="wait">
          {isOrdered ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-2xl mx-auto bg-white rounded-3xl p-8 sm:p-12 border border-emerald-200 text-center my-8 shadow-xl relative overflow-hidden"
            >
              <div className="w-24 h-24 rounded-full bg-emerald-50 border-2 border-emerald-400 flex items-center justify-center mx-auto mb-6 text-emerald-500">
                <CheckCircle2 className="w-12 h-12" />
              </div>

              <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                Payment & Order Confirmed
              </span>

              <h1 className="text-3xl sm:text-4xl font-black text-slate-900 font-display mt-4">
                Thank You for Your Order!
              </h1>

              <p className="text-sm text-slate-500 mt-2 max-w-md mx-auto">
                We've received your order and are preparing it for express dispatch. A confirmation email has been sent to <strong className="text-indigo-600">{formData.email}</strong>.
              </p>

              <div className="mt-8 p-6 rounded-2xl bg-slate-50 border border-slate-200 text-left space-y-3 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">Order Number:</span>
                  <span className="font-bold text-slate-900 font-mono">{orderId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">Est. Delivery Date:</span>
                  <span className="font-bold text-emerald-600">Within 2 Business Days</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">Total Paid:</span>
                  <span className="font-bold text-slate-900 font-display text-sm">${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">Shipping Address:</span>
                  <span className="font-bold text-slate-700">{formData.address}, {formData.city}</span>
                </div>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/orders"
                  className="px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-sm shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 hover:scale-105 transition"
                >
                  <Package className="w-5 h-5" />
                  <span>View My Orders History</span>
                </Link>

                <Link
                  to="/"
                  className="px-8 py-4 rounded-2xl bg-white text-slate-700 hover:text-slate-900 font-bold text-sm border border-slate-200 flex items-center justify-center hover:scale-105 transition"
                >
                  Continue Shopping
                </Link>
              </div>
            </motion.div>
          ) : (
            /* Checkout Form View */
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              
              {/* Left Column: Form Steps */}
              <div className="lg:col-span-7 space-y-8">
                <div>
                  <h1 className="text-3xl font-extrabold text-slate-900 font-display tracking-tight flex items-center gap-3">
                    <Lock className="w-6 h-6 text-indigo-600" />
                    <span>Secure Express Checkout</span>
                  </h1>
                  <p className="text-xs text-slate-500 mt-1 font-medium">
                    Complete your shipping & payment details to finalize your order.
                  </p>
                </div>

                <form onSubmit={handlePlaceOrder} className="space-y-8">
                  {/* Shipping Address Box */}
                  <div className="bg-white rounded-3xl p-6 border border-slate-200 space-y-4 shadow-xs">
                    <h3 className="text-lg font-bold text-slate-900 font-display flex items-center gap-2 border-b border-slate-100 pb-3">
                      <MapPin className="w-5 h-5 text-indigo-600" />
                      <span>1. Shipping Address</span>
                    </h3>

                    <div className="grid sm:grid-cols-2 gap-4 text-xs">
                      <div>
                        <label className="text-slate-600 font-semibold block mb-1">Full Name</label>
                        <input
                          type="text"
                          required
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2.5 rounded-xl glass-input text-xs"
                        />
                      </div>
                      <div>
                        <label className="text-slate-600 font-semibold block mb-1">Email Address</label>
                        <input
                          type="email"
                          required
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2.5 rounded-xl glass-input text-xs"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="text-slate-600 font-semibold block mb-1">Street Address</label>
                        <input
                          type="text"
                          required
                          name="address"
                          value={formData.address}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2.5 rounded-xl glass-input text-xs"
                        />
                      </div>
                      <div>
                        <label className="text-slate-600 font-semibold block mb-1">City</label>
                        <input
                          type="text"
                          required
                          name="city"
                          value={formData.city}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2.5 rounded-xl glass-input text-xs"
                        />
                      </div>
                      <div>
                        <label className="text-slate-600 font-semibold block mb-1">Zip Code</label>
                        <input
                          type="text"
                          required
                          name="zipCode"
                          value={formData.zipCode}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2.5 rounded-xl glass-input text-xs"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Payment Method Selector */}
                  <div className="bg-white rounded-3xl p-6 border border-slate-200 space-y-4 shadow-xs">
                    <h3 className="text-lg font-bold text-slate-900 font-display flex items-center gap-2 border-b border-slate-100 pb-3">
                      <CreditCard className="w-5 h-5 text-indigo-600" />
                      <span>2. Payment Option</span>
                    </h3>

                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { id: "card", label: "Credit Card", icon: "💳" },
                        { id: "upi", label: "Instant Pay / UPI", icon: "⚡" },
                        { id: "cod", label: "Cash on Delivery", icon: "💵" },
                      ].map((method) => (
                        <button
                          key={method.id}
                          type="button"
                          onClick={() => setPaymentMethod(method.id)}
                          className={`p-3.5 rounded-2xl border text-xs font-bold transition flex flex-col items-center gap-1.5 cursor-pointer ${
                            paymentMethod === method.id
                              ? "bg-indigo-50 border-indigo-400 text-indigo-700"
                              : "bg-slate-50 border-slate-200 text-slate-500 hover:text-slate-900 hover:border-slate-300"
                          }`}
                        >
                          <span className="text-lg">{method.icon}</span>
                          <span>{method.label}</span>
                        </button>
                      ))}
                    </div>

                    {paymentMethod === "card" && (
                      <div className="grid sm:grid-cols-3 gap-4 pt-2 text-xs">
                        <div className="sm:col-span-3">
                          <label className="text-slate-600 font-semibold block mb-1">Card Number</label>
                          <input
                            type="text"
                            name="cardNumber"
                            value={formData.cardNumber}
                            onChange={handleInputChange}
                            className="w-full px-4 py-2.5 rounded-xl glass-input font-mono text-xs"
                          />
                        </div>
                        <div>
                          <label className="text-slate-600 font-semibold block mb-1">Expires</label>
                          <input
                            type="text"
                            name="expDate"
                            value={formData.expDate}
                            onChange={handleInputChange}
                            className="w-full px-4 py-2.5 rounded-xl glass-input text-xs"
                          />
                        </div>
                        <div>
                          <label className="text-slate-600 font-semibold block mb-1">CVV Security</label>
                          <input
                            type="password"
                            name="cvv"
                            value={formData.cvv}
                            onChange={handleInputChange}
                            className="w-full px-4 py-2.5 rounded-xl glass-input text-xs"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Submit Order Button */}
                  <button
                    type="submit"
                    className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-indigo-600 hover:from-emerald-500 hover:to-indigo-500 text-white font-extrabold text-base shadow-xl shadow-emerald-500/20 flex items-center justify-center gap-2 cursor-pointer transition hover:scale-[1.02]"
                  >
                    <Lock className="w-5 h-5" />
                    <span>Pay ${total.toFixed(2)} & Place Order</span>
                  </button>
                </form>
              </div>

              {/* Right Column: Order Review Sidebar */}
              <div className="lg:col-span-5">
                <div className="bg-white rounded-3xl p-6 border border-slate-200 space-y-6 sticky top-28 shadow-xs">
                  <h3 className="text-xl font-bold text-slate-900 font-display border-b border-slate-100 pb-3 flex items-center gap-2">
                    <PackageCheck className="w-5 h-5 text-indigo-600" />
                    <span>Order Review</span>
                  </h3>

                  <div className="space-y-4 max-h-80 overflow-y-auto pr-1">
                    {checkoutItems.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-4 p-3 rounded-2xl bg-slate-50 border border-slate-100">
                        <img
                          src={item.thumbnail}
                          alt={item.title}
                          className="w-16 h-16 object-contain rounded-xl bg-white p-2 border border-slate-100"
                        />
                        <div className="flex-1">
                          <h4 className="text-xs font-bold text-slate-900 line-clamp-1">{item.title}</h4>
                          <span className="text-[10px] text-slate-500 block mt-0.5 font-medium">
                            Qty: {item.quantity || 1} • Unit: ${item.price}
                          </span>
                        </div>
                        <span className="text-sm font-extrabold text-emerald-600 font-display">
                          ${(item.price * (item.quantity || 1)).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-slate-100 pt-4 space-y-2 text-xs">
                    <div className="flex justify-between text-slate-600">
                      <span className="font-medium">Items Subtotal</span>
                      <span className="font-bold text-slate-900">${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span className="font-medium">Express Shipping</span>
                      <span className="font-bold text-emerald-600">FREE</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span className="font-medium">Tax (8%)</span>
                      <span className="font-bold text-slate-900">${tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-base font-black text-slate-900 pt-2 border-t border-slate-100">
                      <span>Total</span>
                      <span className="text-emerald-600 font-display text-xl">${total.toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-200 text-xs text-indigo-700 flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 flex-shrink-0 text-indigo-600" />
                    <span className="font-medium">Protected by BuyKart's 100% Money-Back Guarantee.</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </AnimatePresence>
      </main>

      <Toast />
      <Footer />
    </div>
  );
}

export default BuyNow;