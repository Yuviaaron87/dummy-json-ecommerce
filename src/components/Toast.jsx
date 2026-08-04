import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, Info, AlertCircle, X } from "lucide-react";

function Toast() {
  const { toast, setToast, hideToast } = useContext(CartContext);

  // Fallback function to clear toast if hideToast isn't directly exposed
  const handleDismiss = () => {
    if (hideToast) {
      hideToast();
    } else if (setToast) {
      setToast(null);
    }
  };

  return (
    <div
      className="fixed bottom-6 right-6 z-50 pointer-events-none"
      role="status"
      aria-live="polite"
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-2xl glass-panel shadow-xl border border-indigo-200 text-slate-900 bg-white min-w-[280px] max-w-md"
          >
            {/* Success Icon */}
            {toast.type === "success" && (
              <div className="p-2 rounded-xl bg-emerald-100 text-emerald-600 shrink-0">
                <CheckCircle className="w-5 h-5" />
              </div>
            )}

            {/* Info Icon */}
            {toast.type === "info" && (
              <div className="p-2 rounded-xl bg-indigo-100 text-indigo-600 shrink-0">
                <Info className="w-5 h-5" />
              </div>
            )}

            {/* Warning Icon */}
            {toast.type === "warning" && (
              <div className="p-2 rounded-xl bg-amber-100 text-amber-600 shrink-0">
                <AlertCircle className="w-5 h-5" />
              </div>
            )}

            {/* Error / Fallback Icon */}
            {(toast.type === "error" ||
              !["success", "info", "warning"].includes(toast.type)) && (
              <div className="p-2 rounded-xl bg-rose-100 text-rose-600 shrink-0">
                <AlertCircle className="w-5 h-5" />
              </div>
            )}

            {/* Toast Message */}
            <div className="flex-1 text-sm font-semibold text-slate-800 leading-snug">
              {toast.message}
            </div>

            {/* Dismiss Button */}
            <button
              onClick={handleDismiss}
              className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition cursor-pointer shrink-0"
              aria-label="Dismiss notification"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Toast;