import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

function Cart() {
  const { cartItems, removeFromCart } = useContext(CartContext);

  return (
    <>
      <Navbar />

      <div className="max-w-6xl mx-auto p-8">

        <h1 className="text-3xl font-bold mb-8">
          Shopping Cart
        </h1>

        {cartItems.length === 0 ? (
          <h2 className="text-xl text-gray-500">
            Your cart is empty.
          </h2>
        ) : (
          cartItems.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center bg-white shadow rounded-xl p-5 mb-5"
            >
              <div className="flex items-center gap-5">

                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-28 h-28 object-contain"
                />

                <div>
                  <h2 className="text-xl font-bold">
                    {item.title}
                  </h2>

                  <p className="text-gray-500">
                    {item.category}
                  </p>

                  <h3 className="text-green-600 text-xl font-bold mt-2">
                    ${item.price}
                  </h3>
                </div>

              </div>

              <div className="flex gap-3">

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg"
                >
                  Remove
                </button>

                <Link to={`/buy/${item.id}`}>
                  <button className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg">
                    Buy Now
                  </button>
                </Link>

              </div>

            </div>
          ))
        )}

      </div>
    </>
  );
}

export default Cart;