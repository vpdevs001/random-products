import React from "react";

const ProductCard = ({ product }) => {
  return (
    <div className="group bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 hover:-translate-y-1">
      {/* Image */}
      <div className="overflow-hidden">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-48 object-cover group-hover:scale-110 transition duration-500"
        />
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col justify-between h-[220px]">
        <div>
          <h2 className="text-white font-semibold text-sm line-clamp-2">
            {product.title}
          </h2>

          <p className="text-gray-400 text-xs mt-1 line-clamp-2">
            {product.description}
          </p>

          <p className="text-xs text-gray-500 mt-2">
            {product.brand} • {product.category}
          </p>
        </div>

        {/* Bottom */}
        <div className="mt-3 flex justify-between items-center">
          <div>
            <p className="text-lg font-bold text-white">${product.price}</p>
            <p className="text-xs text-green-400">
              {product.discountPercentage}% off
            </p>
          </div>

          <div className="text-xs text-yellow-400">⭐ {product.rating}</div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
