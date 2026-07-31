import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);

  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((response) => response.json())
      .then((data) => {
        setProduct(data);
      });
  }, [id]);

  if (!product) {
    return (
      <h1 className="text-center text-3xl mt-20">
        Loading...
      </h1>
    );
  }

  return (
     <>
    <Navbar />
    <div className="max-w-7xl mx-auto px-8 py-10">

      <Link
        to="/"
        className="text-blue-600 font-semibold hover:underline"
      >
        ← Back to Products
      </Link>

      <div className="grid md:grid-cols-2 gap-16 mt-8">

        {/* Left Side */}

        <div className="bg-gray-100 rounded-xl shadow-lg p-8 flex justify-center items-center">

          <img
            src={product.thumbnail}
            alt={product.title}
            className="w-full max-w-md object-contain"
          />

        </div>

        {/* Right Side */}

        <div>

          <h1 className="text-4xl font-bold">
            {product.title}
          </h1>

          <p className="text-yellow-500 text-xl mt-3">
            ⭐ {product.rating}
          </p>

          <p className="mt-3">
            <span className="font-semibold">
              Brand :
            </span>{" "}
            {product.brand}
          </p>

          <p className="mt-2">
            <span className="font-semibold">
              Category :
            </span>{" "}
            {product.category}
          </p>

          <div className="mt-5 flex items-center gap-4">

            <h2 className="text-4xl font-bold text-green-600">
              ${product.price}
            </h2>

            <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm">
              {product.discountPercentage}% OFF
            </span>

          </div>

          <p className="mt-4 text-green-700 font-semibold">
            {product.stock} Items Available
          </p>

          <div className="mt-8">

            <h2 className="text-2xl font-bold mb-2">
              Description
            </h2>

            <p className="text-gray-600 leading-8">
              {product.description}
            </p>

          </div>

          <div className="flex gap-5 mt-10">

        <button
            onClick={() => addToCart(product)}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg"
        >
            Add To Cart
        </button>
        <Link to={`/buy/${product.id}`}>
  <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg transition">
    Buy Now
  </button>
</Link>

          </div>

        </div>

      </div>

    </div>
    </>
  );
}

export default ProductDetails;