import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div className="border rounded-lg shadow-md p-4">

      <img
        src={product.thumbnail}
        alt={product.title}
        className="w-full h-48 object-cover rounded"
      />

      <h2 className="text-lg font-bold mt-3">
        {product.title}
      </h2>

      <p className="text-gray-500">
        {product.category}
      </p>

      <p className="text-green-600 font-bold">
        ${product.price}
      </p>
       
       <Link to={`/product/${product.id}`}>
      <button className="bg-blue-600 text-white px-4 py-2 rounded mt-3">
       Buy Now
      </button>
      </Link>

    </div>
  );
}

export default ProductCard;