import React, { useEffect, useState } from "react";
import { fetchProducts } from "../services/api";
import ProductCard from "./ProductCard";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  const loadProducts = async (p = 1) => {
    setLoading(true);
    const res = await fetchProducts(p);

    setProducts(res.products);
    setTotalPages(res.totalPages);
    setPage(res.currentPage);

    setLoading(false);
  };

  useEffect(() => {
    loadProducts(1);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-white text-3xl font-bold">Products</h1>
      </div>

      {/* Loading */}
      {loading ? (
        <div className="text-gray-400">Loading...</div>
      ) : (
        <>
          {/* Grid */}
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center items-center gap-3 mt-8">
            <button
              onClick={() => loadProducts(page - 1)}
              disabled={page === 1}
              className="px-4 py-2 bg-gray-800 text-white rounded disabled:opacity-50"
            >
              Prev
            </button>

            <span className="text-gray-300 text-sm">
              Page {page} / {totalPages}
            </span>

            <button
              onClick={() => loadProducts(page + 1)}
              disabled={page === totalPages}
              className="px-4 py-2 bg-gray-800 text-white rounded disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default ProductList;
