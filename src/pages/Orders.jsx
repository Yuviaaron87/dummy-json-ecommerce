import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Toast from "../components/Toast";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Package, 
  Truck, 
  ArrowLeft, 
  ShoppingBag, 
  MapPin,
  CreditCard,
  RefreshCw
} from "lucide-react";

function Orders() {
  const { orders = [], addToCart, showToastNotification } = useContext(CartContext);

  const handleReorder = (items) => {
    if (!items || items.length === 0) return;

    items.forEach((item) => {
      addToCart(item, item.quantity || 1);
    });

    if (showToastNotification) {
      showToastNotification("Items added back to your cart! 🛍️", "success");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col justify-between selection:bg-indigo-500 selection:text-white">
      <Navbar />

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        {/* Top Title Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-display tracking-tight flex items-center gap-3 flex-wrap">
              <Package className="w-8 h-8 text-indigo-600" />
              <span>My Orders History</span>
              <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200">
                {orders.length} {orders.length === 1 ? "Order" : "Orders"} Placed
              </span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 font-medium">
              Track active shipments, view invoice receipts, and easily re-order past items.
            </p>
          </div>

          <Link
            to="/"
            className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white border border-slate-200 text-slate-700 hover:text-indigo-600 hover:border-indigo-200 text-xs font-bold transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Store</span>
          </Link>
        </div>

        {/* Empty Orders State */}
        {orders.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="py-20 flex flex-col items-center justify-center text-center bg-white rounded-3xl p-8 border border-slate-200 max-w-md mx-auto my-12 shadow-xs"
          >
            <div className="w-20 h-20 rounded-3xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-6">
              <Package className="w-10 h-10" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 font-display">No Orders Placed Yet</h2>
            <p className="text-sm text-slate-500 mt-2 font-medium">
              You haven't confirmed or booked any orders yet. Start exploring our store to find great items!
            </p>
            <Link
              to="/"
              className="mt-8 px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-sm shadow-lg shadow-indigo-500/20 hover:scale-105 transition flex items-center gap-2"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Explore Products & Shop Now</span>
            </Link>
          </motion.div>
        ) : (
          /* Orders List */
          <div className="space-y-6">
            <AnimatePresence>
              {orders.map((order, index) => (
                <motion.div
                  key={order.id || index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-6"
                >
                  {/* Order Header Info */}
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-slate-100">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-sm font-black text-slate-900 font-mono bg-indigo-50 px-3 py-1 rounded-xl border border-indigo-200">
                        {order.id || `#ORD-${index + 1000}`}
                      </span>
                      <span className="text-xs text-slate-500 font-medium">
                        Placed on {order.date || new Date().toLocaleDateString()}
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                        <Truck className="w-3.5 h-3.5" />
                        <span>{order.status || "In Transit"}</span>
                      </span>

                      <span className="text-xs text-slate-500 font-medium">
                        Est. Delivery: <strong className="text-slate-900">{order.estimatedDelivery || "2 Days"}</strong>
                      </span>
                    </div>
                  </div>

                  {/* Order Items Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {order.items && order.items.map((item, idx) => (
                      <div
                        key={item.id || idx}
                        className="flex items-center gap-4 p-3 rounded-2xl bg-slate-50 border border-slate-100"
                      >
                        <div className="w-16 h-16 rounded-xl bg-white p-2 flex-shrink-0 flex items-center justify-center border border-slate-100">
                          <img
                            src={item.thumbnail || item.images?.[0] || "/placeholder.png"}
                            alt={item.title || "Product"}
                            className="max-h-full max-w-full object-contain"
                          />
                        </div>

                        <div className="flex-1 overflow-hidden">
                          <h4 className="text-xs font-bold text-slate-900 truncate">{item.title}</h4>
                          {item.category && (
                            <span className="text-[10px] text-indigo-600 font-bold uppercase block mt-0.5">
                              {item.category}
                            </span>
                          )}
                          <span className="text-xs text-slate-500 block mt-1 font-medium">
                            Qty: <strong className="text-slate-700">{item.quantity || 1}</strong> × ${item.price}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Order Bottom Actions & Shipping Summary */}
                  <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="flex flex-wrap items-center gap-6 text-xs text-slate-500">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-indigo-600" />
                        <span>Deliver to: <strong className="text-slate-800">{order.shippingAddress?.fullName || "Customer"}, {order.shippingAddress?.city || "Standard Location"}</strong></span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <CreditCard className="w-4 h-4 text-emerald-600" />
                        <span>Paid via: <strong className="text-slate-800 capitalize">{order.paymentMethod || "Card"}</strong></span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 self-end sm:self-auto">
                      <div className="text-right">
                        <span className="text-[10px] text-slate-400 font-bold uppercase block">Total Amount</span>
                        <span className="text-xl font-black text-emerald-600 font-display">
                          ${typeof order.total === "number" ? order.total.toFixed(2) : "0.00"}
                        </span>
                      </div>

                      <button
                        onClick={() => handleReorder(order.items || [])}
                        className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md shadow-indigo-500/20 flex items-center gap-1.5 transition cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>Buy Again</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </main>

      <Toast />
      <Footer />
    </div>
  );
}

export default Orders;