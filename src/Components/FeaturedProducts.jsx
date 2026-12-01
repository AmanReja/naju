import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllProducts } from "../redux/actions/productActions";
import { ArrowRight } from "lucide-react";
import ProductCard from "./ProductCard";

export default function FeaturedProducts({
  wishlist = [],
  onToggleWishlist,
  onAddToCart,
}) {
  const dispatch = useDispatch();

  const { products = [], loading, error } = useSelector(
    (state) => state.products
  );
  console.log(products);
  

  useEffect(() => {
    if (!products.length) {
      dispatch(getAllProducts());
    }
  }, [dispatch, products.length]);

  if (loading) {
    return <div className="py-16 text-center">Loading products...</div>;
  }

  if (error) {
    return (
      <div className="py-16 text-center text-red-500">
        {error}
      </div>
    );
  }

  return (
    <section className="py-16 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              Top Choices
            </span>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-1">
              Featured Products
            </h2>
          </div>

          <a
            href="#"
            className="text-sm font-semibold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
          >
            View all <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isFav={wishlist.includes(product.id)}
              onToggleWishlist={onToggleWishlist}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </div>
    </section>
  );
}