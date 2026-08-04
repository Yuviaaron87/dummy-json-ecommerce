import {
  ShoppingBag,
  Heart,
  ShieldCheck,
  Truck,
  RefreshCcw,
  Headset,
  ArrowRight,
  Globe,
  Share2,
  MessageCircle,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="bg-white border-t border-slate-200 text-slate-600 text-sm mt-20">
      {/* Top Guarantee Perks Bar */}
      <div className="border-b border-slate-200/80 py-8 bg-slate-50/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-center gap-4 p-4 rounded-2xl glass-panel border-slate-200 bg-white">
              <div className="p-3 rounded-xl bg-indigo-50 text-indigo-600">
                <Truck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 font-display">
                  Free Shipping
                </h4>
                <p className="text-xs text-slate-500 mt-0.5 font-medium">
                  On all orders over $50
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 rounded-2xl glass-panel border-slate-200 bg-white">
              <div className="p-3 rounded-xl bg-emerald-50 text-emerald-600">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 font-display">
                  100% Secure Checkout
                </h4>
                <p className="text-xs text-slate-500 mt-0.5 font-medium">
                  256-bit SSL Encryption
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 rounded-2xl glass-panel border-slate-200 bg-white">
              <div className="p-3 rounded-xl bg-amber-50 text-amber-600">
                <RefreshCcw className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 font-display">
                  30-Day Easy Returns
                </h4>
                <p className="text-xs text-slate-500 mt-0.5 font-medium">
                  Hassle-free money back
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 rounded-2xl glass-panel border-slate-200 bg-white">
              <div className="p-3 rounded-xl bg-pink-50 text-pink-600">
                <Headset className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 font-display">
                  24/7 VIP Support
                </h4>
                <p className="text-xs text-slate-500 mt-0.5 font-medium">
                  Dedicated assistance
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-md">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <span className="text-2xl font-extrabold text-slate-900 font-display">
                Buy<span className="gradient-text">Kart</span>
              </span>
            </Link>
            <p className="mt-4 text-slate-600 text-xs sm:text-sm leading-relaxed max-w-sm">
              Your premier destination for luxury beauty, tech, apparel, and
              lifestyle items. Experience effortless shopping with instant
              dispatch and guaranteed satisfaction.
            </p>
            <div className="flex items-center gap-3 mt-6">
              <a
                href="#"
                className="p-2.5 rounded-xl glass-panel text-slate-500 hover:text-indigo-600 hover:border-indigo-200 transition bg-white border border-slate-200"
              >
                <Globe className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="p-2.5 rounded-xl glass-panel text-slate-500 hover:text-indigo-600 hover:border-indigo-200 transition bg-white border border-slate-200"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="p-2.5 rounded-xl glass-panel text-slate-500 hover:text-indigo-600 hover:border-indigo-200 transition bg-white border border-slate-200"
              >
                <Share2 className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="text-slate-900 font-bold font-display mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <Link
                  to="/"
                  className="hover:text-indigo-600 transition font-medium"
                >
                  Catalog Home
                </Link>
              </li>
              <li>
                <Link
                  to="/cart"
                  className="hover:text-indigo-600 transition font-medium"
                >
                  My Shopping Cart
                </Link>
              </li>
              <li>
                <a
                  href="#trending"
                  className="hover:text-indigo-600 transition font-medium"
                >
                  Trending Deals
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-indigo-600 transition font-medium"
                >
                  New Arrivals
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Customer Care */}
          <div>
            <h4 className="text-slate-900 font-bold font-display mb-4">
              Customer Care
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <a
                  href="#"
                  className="hover:text-indigo-600 transition font-medium"
                >
                  Order Status
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-indigo-600 transition font-medium"
                >
                  Shipping Policy
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-indigo-600 transition font-medium"
                >
                  Returns & Exchange
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-indigo-600 transition font-medium"
                >
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Newsletter */}
          <div>
            <h4 className="text-slate-900 font-bold font-display mb-4">
              Stay Updated
            </h4>
            <p className="text-xs text-slate-500 mb-4 font-medium">
              Subscribe to unlock 10% off your first order and stay ahead of
              exclusive flash sales.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email..."
                  className="w-full px-4 py-2.5 rounded-xl glass-input text-xs placeholder:text-slate-400 focus:ring-2 focus:ring-indigo-500/30 bg-white"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg bg-indigo-600 text-white hover:bg-indigo-500 transition cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              {subscribed && (
                <p className="text-xs text-emerald-600 font-bold animate-fadeIn">
                  ✨ Thank you for subscribing! Check your inbox.
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500 gap-4">
          <p>
            © {new Date().getFullYear()} BuyKart Inc. All rights reserved. Crafted
            for excellence.
          </p>
          <div className="flex items-center gap-4 font-semibold text-slate-600">
            <span>Visa</span>
            <span>Mastercard</span>
            <span>Apple Pay</span>
            <span>PayPal</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;