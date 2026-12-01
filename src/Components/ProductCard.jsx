import React from 'react';
import { Heart, Star } from 'lucide-react';

export default function ProductCard({ product, isFav, onToggleWishlist, onAddToCart }) {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-xl transition flex flex-col group">
      {/* Product Image & Badges */}
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
        />
        {product.badge && (
          <span className="absolute top-3 left-3 bg-rose-500 text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-sm">
            {product.badge}
          </span>
        )}
        <button
          onClick={() => onToggleWishlist(product.id)}
          className={`absolute top-3 right-3 p-2 rounded-full transition shadow-xs ${
            isFav ? 'bg-rose-50 text-rose-500' : 'bg-white/80 backdrop-blur-sm text-gray-600 hover:text-rose-500'
          }`}
        >
          <Heart className={`w-4 h-4 ${isFav ? 'fill-rose-500' : ''}`} />
        </button>
      </div>

      {/* Details */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
            {product.category}
          </span>
          <h3 className="font-semibold text-sm text-gray-900 mt-1 line-clamp-2 hover:text-indigo-600 cursor-pointer">
            {product.name}
          </h3>
          
          <div className="flex items-center gap-1.5 mt-2">
            <div className="flex text-amber-400">
              <Star className="w-3.5 h-3.5 fill-current" />
            </div>
            <span className="text-xs font-bold text-gray-800">{product.rating}</span>
            <span className="text-xs text-gray-400">({product.reviews})</span>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-gray-50 flex items-center justify-between">
          <div>
            <span className="text-base font-extrabold text-gray-900">${product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="ml-2 text-xs text-gray-400 line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
          <button
            onClick={() => onAddToCart(product)}
            className="px-3 py-1.5 bg-indigo-50 hover:bg-indigo-600 text-indigo-600 hover:text-white rounded-lg text-xs font-semibold transition"
          >
            + Cart
          </button>
        </div>
      </div>
    </div>
  );
}