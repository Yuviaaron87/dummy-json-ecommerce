import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";

function BuyNow() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((response) => response.json())
      .then((data) => {
        setProduct(data);
      });
  }, [id]);

  if (!product) {
    return <h1 className="text-center mt-20 text-3xl">Loading...</h1>;
  }

  return (
    <>
      <Navbar />

      <div className="max-w-6xl mx-auto p-10">

        <h1 className="text-4xl font-bold mb-8">
          Order Summary
        </h1>

        <div className="bg-white shadow-lg rounded-xl p-8 flex gap-10">

          <img
            src={product.thumbnail}
            alt={product.title}
            className="w-72 h-72 object-contain"
          />

          <div>

            <h2 className="text-3xl font-bold">
              {product.title}
            </h2>

            <p className="text-gray-600 mt-4">
              {product.description}
            </p>

            <h3 className="text-4xl text-green-600 font-bold mt-6">
              ${product.price}
            </h3>

            <button className="mt-8 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg text-lg">
              Proceed to Payment
            </button>

          </div>

        </div>

      </div>
    </>
  );
}

export default BuyNow;