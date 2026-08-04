import { motion } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Zap,
  Star,
  ShoppingBag,
  Flame,
} from "lucide-react";

function HeroBanner({ onExploreClick }) {
  return (
    <div className="relative overflow-hidden pt-8 pb-16 lg:pt-12 lg:pb-24 border-b border-slate-200/80 bg-gradient-to-b from-indigo-50/40 via-white to-slate-50">
      {/* Background Decorative Glow Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-indigo-500/15 rounded-full blur-[120px] pointer-events-none animate-pulse-glow" />
      <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-pink-400/15 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[300px] h-[300px] bg-emerald-400/15 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Text Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border-indigo-200 text-xs font-bold text-indigo-700 mb-6 shadow-xs bg-white/80">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
              <Flame className="w-4 h-4 text-amber-500" />
              <span>Exclusive Deals of the Month</span>
              <span className="bg-indigo-100 px-2 py-0.5 rounded-full text-[10px] text-indigo-800 uppercase font-extrabold">
                NEW
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 font-display leading-[1.1] mb-6">
              Discover Extraordinary <br className="hidden sm:inline" />
              <span className="gradient-text">Products & Tech.</span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl font-normal leading-relaxed mb-8">
              Explore curated premium collections with lightning-fast delivery,
              unbeatable prices, and 100% verified authentic items. Upgrade
              your everyday setup today.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 items-center w-full sm:w-auto">
              <button
                onClick={onExploreClick}
                className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white font-bold text-base shadow-xl shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-[1.02] active:scale-[0.98] transition duration-200 flex items-center justify-center gap-3 cursor-pointer group"
              >
                <span>Shop All Products</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href="#trending"
                className="w-full sm:w-auto px-7 py-3.5 rounded-2xl glass-panel text-slate-700 font-bold text-base hover:bg-slate-100 hover:text-slate-900 transition duration-200 flex items-center justify-center gap-2 border border-slate-200 shadow-xs"
              >
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>Trending Deals</span>
              </a>
            </div>

            {/* Social Trust Badges */}
            <div className="mt-12 pt-8 border-t border-slate-200/80 flex flex-wrap items-center gap-6 sm:gap-8 text-slate-600 text-xs">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-400 to-orange-500 border-2 border-white flex items-center justify-center font-bold text-slate-950 text-[10px]">
                    JD
                  </div>
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 border-2 border-white flex items-center justify-center font-bold text-white text-[10px]">
                    SK
                  </div>
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-emerald-400 to-teal-500 border-2 border-white flex items-center justify-center font-bold text-slate-950 text-[10px]">
                    AR
                  </div>
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                  <span className="font-semibold text-slate-800 mt-0.5">
                    50,000+ Happy Shoppers
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                <span className="font-semibold text-slate-700">
                  2-Year Official Warranty
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-indigo-600" />
                <span className="font-semibold text-slate-700">
                  Instant Dispatch
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Graphical Cards Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 relative mt-6 lg:mt-0"
          >
            {/* Center Showcase Card */}
            <div className="relative rounded-3xl glass-card p-6 shadow-xl border border-slate-200 bg-white/90 overflow-hidden group">
              {/* Product Glow */}
              <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/5 via-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10 flex flex-col items-center">
                <div className="w-full h-64 sm:h-72 rounded-2xl bg-indigo-50/50 overflow-hidden flex items-center justify-center p-6 relative border border-indigo-100/60">
                  <img
                    src="https://cdn.dummyjson.com/products/images/beauty/Essence%20Mascara%20Lash%20Princess/1.png"
                    alt="Featured Product"
                    className="w-full h-full object-contain filter drop-shadow-lg group-hover:scale-105 transition-transform duration-500 animate-float"
                  />
                  <span className="absolute top-3 left-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                    HOT #1 SELLER
                  </span>
                </div>

                <div className="w-full mt-5 flex justify-between items-center">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 font-display">
                      Essence Lash Princess
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 font-medium">
                      Beauty & Personal Care • Rating 4.94 ⭐
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-black text-emerald-600 font-display">
                      $9.99
                    </span>
                    <span className="block text-xs text-slate-400 line-through">
                      $14.99
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating Mini Overlay Badge 1 */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute top-2 right-2 sm:-top-3 sm:-right-3 glass-panel p-3 rounded-2xl shadow-lg border border-indigo-200 bg-white/95 flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">
                    Free Gift Pack
                  </div>
                  <div className="text-[10px] text-slate-500 font-medium">
                    On orders over $99
                  </div>
                </div>
              </motion.div>

              {/* Floating Mini Overlay Badge 2 */}
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}
                className="absolute bottom-2 left-2 sm:-bottom-3 sm:-left-3 glass-panel p-3 rounded-2xl shadow-lg border border-pink-200 bg-white/95 flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-pink-100 text-pink-600 flex items-center justify-center font-bold">
                  ⚡
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">
                    Flash Deal 40% OFF
                  </div>
                  <div className="text-[10px] text-emerald-600 font-bold">
                    Ends in 04h : 22m
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default HeroBanner;