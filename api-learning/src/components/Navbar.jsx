import { ShoppingCart } from "lucide-react";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

function Navbar() {
    const { cartItems } = useContext(CartContext);
  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-yellow-600 text-white">

      <h1 className="text-2xl font-bold">
        BuyKart
      </h1>

     <input
         type="text"
         placeholder="Search products..."
         className="w-96 px-4 py-2 rounded-lg bg-white text-black placeholder-gray-500 outline-none"
    />

     <Link to="/cart">
     <div className="relative cursor-pointer">

      🛒

    <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
      {cartItems.length}
    </span>

    </div>
    </Link>

    </nav>
  );
}

export default Navbar;