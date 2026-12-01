// src/pages/Shop.jsx
import React, { useMemo, useState } from "react";
import {
  Search,
  ShoppingBag,
  Star,
  ArrowRight,
  Sparkles,
  SlidersHorizontal,
  Heart,
  Plus,
  Zap,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../Context/CartContext";

export const products = [
  {
    id: 1,
    name: "Professional Magic Card Deck",
    category: "Card Magic",
    price: 499,
    oldPrice: 699,
    rating: 4.9,
    reviews: 128,
    image: "https://images.unsplash.com/photo-1606167668584-78701c57f13d?w=900",
    tag: "Bestseller",
    description: "Premium playing cards for professional magic performances.",
  },
  {
    id: 2,
    name: "Magician's Wand",
    category: "Accessories",
    price: 799,
    oldPrice: 999,
    rating: 4.8,
    reviews: 86,
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=900",
    tag: "Popular",
    description: "A classic magician's wand for your next performance.",
  },
  {
    id: 3,
    name: "Magic Practice Kit",
    category: "Magic Kits",
    price: 1299,
    oldPrice: 1799,
    rating: 5.0,
    reviews: 215,
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=900",
    tag: "Beginner Friendly",
    description: "Everything you need to start learning magic at home.",
  },
  {
    id: 4,
    name: "Close-Up Magic Mat",
    category: "Accessories",
    price: 899,
    oldPrice: 1199,
    rating: 4.7,
    reviews: 74,
    image: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=900",
    tag: "Premium",
    description: "A soft performance surface for cards and close-up tricks.",
  },
  {
    id: 5,
    name: "Mentalism Starter Set",
    category: "Mentalism",
    price: 1499,
    oldPrice: 1999,
    rating: 4.9,
    reviews: 62,
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900",
    tag: "New",
    description: "Tools to help you explore predictions and mentalism.",
  },
  {
    id: 6,
    name: "Professional Card Holder",
    category: "Card Magic",
    price: 599,
    oldPrice: 799,
    rating: 4.8,
    reviews: 91,
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=900",
    tag: "Popular",
    description: "Keep your cards protected and ready for performance.",
  },
  {
    id: 7,
    name: "Stage Performance Accessories",
    category: "Stage Magic",
    price: 1899,
    oldPrice: 2499,
    rating: 4.9,
    reviews: 43,
    image: "https://images.unsplash.com/photo-1503095396549-807759245b35?w=900",
    tag: "Professional",
    description: "Performance accessories for your stage magic setup.",
  },
  {
    id: 8,
    name: "Magic Beginner Box",
    category: "Magic Kits",
    price: 999,
    oldPrice: 1399,
    rating: 4.8,
    reviews: 157,
    image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=900",
    tag: "Great Value",
    description: "A collection of beginner-friendly magic essentials.",
  },
];

const categories = [
  "All Products",
  "Card Magic",
  "Magic Kits",
  "Accessories",
  "Mentalism",
  "Stage Magic",
];

export default function Shop() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Products");
  const [sortBy, setSortBy] = useState("featured");
  const [wishlist, setWishlist] = useState([]);

  const navigate = useNavigate();
  const { cartItems, addToCart, buyNow, cartCount, cartSubtotal } = useCart();

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.description.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        activeCategory === "All Products" || product.category === activeCategory;

      return matchesSearch && matchesCategory;
    });

    if (sortBy === "low") result.sort((a, b) => a.price - b.price);
    else if (sortBy === "high") result.sort((a, b) => b.price - a.price);
    else if (sortBy === "rating") result.sort((a, b) => b.rating - a.rating);

    return result;
  }, [search, activeCategory, sortBy]);

  const toggleWishlist = (productId) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  return (
    <div className="min-h-screen bg-[#f8f6f0] dark:bg-[#0c0c14] text-[#17172b] dark:text-white transition-colors duration-300">
      
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#17172b] dark:bg-[#07070d] px-5 py-20 text-white md:py-24 transition-colors">
        <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full bg-[#d97735]/20 blur-3xl pointer-events-none" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d97735]/40 bg-[#d97735]/10 px-4 py-2 text-sm text-[#f2b77f]">
              <Sparkles size={16} />
              The Magician's Collection
            </div>

            <h1 className="max-w-xl text-4xl font-black leading-tight md:text-6xl">
              Your Magic.
              <span className="block text-[#e69a58]">Your Tools.</span>
              Your Stage.
            </h1>

            <p className="mt-6 max-w-lg text-base leading-8 text-white/65">
              Discover carefully selected magic props, card decks, accessories
              and beginner kits to bring your performances to life.
            </p>

            <a
              href="#shop-products"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#d97735] hover:bg-[#c5672b] px-6 py-3.5 font-bold text-white transition active:scale-95"
            >
              Shop Collection <ArrowRight size={18} />
            </a>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1606167668584-78701c57f13d?w=1000"
              alt="Magic cards and accessories"
              className="h-[330px] w-full rounded-3xl object-cover shadow-2xl md:h-[420px]"
            />
            <div className="absolute -bottom-5 right-5 rounded-2xl bg-white dark:bg-[#17172b] p-4 text-[#17172b] dark:text-white shadow-xl md:right-8 border border-black/5 dark:border-white/10">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-[#f8e7d6] dark:bg-amber-400/10 p-3 text-[#d97735] dark:text-amber-400">
                  <ShoppingBag size={24} />
                </div>
                <div>
                  <p className="font-bold">Magic Essentials</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Tools for every magician
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="border-b border-[#e8e1d6] dark:border-white/10 bg-white dark:bg-[#12121d] px-5 py-7 transition-colors">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 text-center sm:grid-cols-3">
          {[
            ["Quality Products", "Selected magic essentials"],
            ["Beginner Friendly", "Start your magic journey"],
            ["Secure Shopping", "A simple shopping experience"],
          ].map(([title, subtitle]) => (
            <div key={title}>
              <h3 className="font-bold">{title}</h3>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{subtitle}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Products Section */}
      <section id="shop-products" className="mx-auto max-w-7xl px-5 py-16 md:py-20">
        <div className="mb-9 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#d97735]">
              The Magic Store
            </p>
            <h2 className="text-3xl font-black md:text-4xl">
              Explore Our Collection
            </h2>
            <p className="mt-3 text-gray-500 dark:text-gray-400">
              Find the right tools to make every performance memorable.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="flex items-center gap-3 rounded-xl border border-[#e5ded3] dark:border-white/10 bg-white dark:bg-[#17172b] px-4 py-3 sm:w-64">
              <Search size={18} className="text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products..."
                className="w-full bg-transparent text-sm outline-none dark:text-white placeholder-gray-400"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-xl border border-[#e5ded3] dark:border-white/10 bg-white dark:bg-[#17172b] px-4 py-3 text-sm outline-none dark:text-white"
            >
              <option value="featured">Featured</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {/* Category filters */}
        <div className="mb-8 flex gap-2 overflow-x-auto pb-3 scrollbar-none">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                activeCategory === category
                  ? "bg-[#17172b] text-white dark:bg-amber-400 dark:text-[#0c0c14]"
                  : "border border-[#e5ded3] dark:border-white/10 bg-white dark:bg-[#17172b] text-gray-600 dark:text-gray-300 hover:border-[#d97735] hover:text-[#d97735]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Status bar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Showing <span className="font-bold text-[#17172b] dark:text-white">{filteredProducts.length}</span> products
          </p>

          <button
            onClick={() => navigate("/cart")}
            className="flex items-center gap-2 rounded-xl bg-white dark:bg-[#17172b] border border-gray-200 dark:border-white/10 px-4 py-2.5 text-sm hover:border-[#d97735] transition shadow-sm"
          >
            <ShoppingBag size={17} className="text-[#d97735]" />
            <span className="font-semibold">Cart: {cartCount} items</span>
            <span className="text-gray-400">₹{cartSubtotal.toLocaleString("en-IN")}</span>
          </button>
        </div>

        {/* Product grid */}
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product) => {
            const inCart = cartItems.find((item) => item.id === product.id);
            const quantity = inCart ? inCart.quantity : 0;
            const isWishlisted = wishlist.includes(product.id);

            return (
              <article
                key={product.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#eee7dc] dark:border-white/10 bg-white dark:bg-[#141422] transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-60 overflow-hidden bg-[#f0ece5] dark:bg-[#1c1c2e]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />

                  <span className="absolute left-3 top-3 rounded-full bg-[#17172b]/90 backdrop-blur-md px-3 py-1.5 text-xs font-bold text-white">
                    {product.tag}
                  </span>

                  <button
                    onClick={() => toggleWishlist(product.id)}
                    aria-label="Toggle wishlist"
                    className={`absolute right-3 top-3 rounded-full p-2.5 shadow-md transition ${
                      isWishlisted
                        ? "bg-[#d97735] text-white"
                        : "bg-white dark:bg-[#17172b] text-[#17172b] dark:text-white hover:text-[#d97735]"
                    }`}
                  >
                    <Heart
                      size={17}
                      fill={isWishlisted ? "currentColor" : "none"}
                    />
                  </button>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#d97735]">
                      {product.category}
                    </span>
                    <span className="flex items-center gap-1 text-xs font-bold">
                      <Star size={14} fill="#e69a58" stroke="#e69a58" />
                      {product.rating}
                      <span className="font-normal text-gray-400">
                        ({product.reviews})
                      </span>
                    </span>
                  </div>

                  <h3 className="text-lg font-bold transition group-hover:text-[#d97735] line-clamp-2">
                    {product.name}
                  </h3>

                  <p className="mt-2 text-sm leading-5 text-gray-500 dark:text-gray-400 line-clamp-2">
                    {product.description}
                  </p>

                  <div className="mt-4 flex items-center gap-2">
                    <span className="text-xl font-black">
                      ₹{product.price.toLocaleString("en-IN")}
                    </span>
                    <span className="text-sm text-gray-400 line-through">
                      ₹{product.oldPrice.toLocaleString("en-IN")}
                    </span>
                  </div>

                  {/* Actions: Add to Cart + Direct Buy Now */}
                  <div className="mt-5 pt-2 grid grid-cols-2 gap-2 mt-auto">
                    {/* Add to Cart button */}
                    <button
                      onClick={() => addToCart(product)}
                      className={`flex items-center justify-center gap-1.5 rounded-xl px-3 py-3 text-xs font-bold transition active:scale-95 ${
                        quantity > 0
                          ? "bg-[#f5e8db] dark:bg-amber-400/20 text-[#17172b] dark:text-amber-300 border border-amber-300/40"
                          : "bg-gray-100 dark:bg-white/10 text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-white/20"
                      }`}
                    >
                      {quantity > 0 ? (
                        <>In Cart ({quantity}) <Plus size={14} /></>
                      ) : (
                        <>
                          <ShoppingBag size={15} /> Add
                        </>
                      )}
                    </button>

                    {/* Direct Buy Now button */}
                    <button
                      onClick={() => buyNow(product)}
                      className="flex items-center justify-center gap-1.5 rounded-xl bg-[#d97735] hover:bg-[#c5672b] text-white px-3 py-3 text-xs font-bold shadow-md shadow-orange-950/20 active:scale-95 transition"
                    >
                      <Zap size={14} className="fill-white" />
                      Buy Now
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {filteredProducts.length === 0 && (
          <div className="rounded-2xl border border-dashed border-[#d9cfc0] dark:border-white/10 py-16 text-center">
            <SlidersHorizontal className="mx-auto mb-3 text-gray-400" size={32} />
            <h3 className="text-lg font-bold">No products found</h3>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Try another search or category.
            </p>
            <button
              onClick={() => {
                setSearch("");
                setActiveCategory("All Products");
                setSortBy("featured");
              }}
              className="mt-5 font-bold text-[#d97735]"
            >
              Clear filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}