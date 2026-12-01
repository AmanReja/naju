
import React from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Star,
  Clock,
  BookOpen,
  ShoppingBag,
  Sparkles,
  Heart,
} from "lucide-react";

const featuredCourses = [
  {
    id: 1,
    title: "The Art of Close-Up Magic",
    category: "Close-Up Magic",
    level: "Beginner",
    duration: "6 Weeks",
    lessons: 24,
    rating: 4.9,
    students: "2.4K",
    price: 1499,
    oldPrice: 2499,
    image:
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=900",
    tag: "Bestseller",
  },
  {
    id: 2,
    title: "Professional Card Mastery",
    category: "Card Magic",
    level: "Intermediate",
    duration: "8 Weeks",
    lessons: 32,
    rating: 4.8,
    students: "1.8K",
    price: 1999,
    oldPrice: 2999,
    image:
      "https://images.unsplash.com/photo-1606167668584-78701c57f13d?w=900",
    tag: "Popular",
  },
  {
    id: 3,
    title: "Mentalism & Mind Reading",
    category: "Mentalism",
    level: "Advanced",
    duration: "10 Weeks",
    lessons: 40,
    rating: 4.9,
    students: "980",
    price: 2499,
    oldPrice: 3499,
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900",
    tag: "Advanced",
  },
];

const featuredProducts = [
  {
    id: 1,
    name: "Professional Magic Card Deck",
    category: "Card Magic",
    price: 499,
    oldPrice: 699,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1606167668584-78701c57f13d?w=900",
    tag: "Bestseller",
  },
  {
    id: 2,
    name: "Magician's Wand",
    category: "Accessories",
    price: 799,
    oldPrice: 999,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=900",
    tag: "Popular",
  },
  {
    id: 3,
    name: "Magic Practice Kit",
    category: "Magic Kits",
    price: 1299,
    oldPrice: 1799,
    rating: 5.0,
    image:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=900",
    tag: "Beginner Friendly",
  },
];

const FeaturedCollection = () => {
  const navigate = useNavigate();

  const handleAddToCart = (product) => {
    // Connect your Redux add-to-cart action here.
    navigate("/shop", {
      state: { selectedProduct: product },
    });
  };

  return (
    <section className="overflow-hidden bg-[#f8f6f0] px-5 py-16 md:py-24">
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mb-12 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#e8d4bd] bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#c56b30]">
            <Sparkles size={15} />
            Discover the Magic
          </div>

          <h2 className="text-3xl font-black leading-tight text-[#17172b] md:text-5xl">
            Everything You Need to
            <span className="block text-[#d97735]">
              Become a Magician
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-500 md:text-base">
            Learn incredible magic skills and explore professional magic
            tools. Start your journey with our handpicked courses and
            collections.
          </p>
        </div>

        {/* Courses section */}
        <div className="mb-20">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#d97735]">
                Learn Something Amazing
              </p>
              <h3 className="text-2xl font-black text-[#17172b] md:text-3xl">
                Featured Courses
              </h3>
              <p className="mt-2 text-sm text-gray-500">
                Master new skills with expert-guided lessons.
              </p>
            </div>

            <button
              onClick={() => navigate("/courses")}
              className="group flex items-center gap-2 rounded-xl border border-[#17172b] px-5 py-3 text-sm font-bold text-[#17172b] transition hover:bg-[#17172b] hover:text-white"
            >
              View All Courses
              <ArrowRight
                size={17}
                className="transition group-hover:translate-x-1"
              />
            </button>
          </div>

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {featuredCourses.map((course) => (
              <article
                key={course.id}
                className="group overflow-hidden rounded-2xl border border-[#eee7dc] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />

                  <span className="absolute left-4 top-4 rounded-full bg-[#17172b] px-3 py-1.5 text-xs font-bold text-white">
                    {course.tag}
                  </span>

                  <span className="absolute bottom-4 right-4 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-[#17172b]">
                    {course.level}
                  </span>
                </div>

                <div className="p-6">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#d97735]">
                      {course.category}
                    </span>

                    <span className="flex items-center gap-1 text-sm font-bold">
                      <Star
                        size={15}
                        fill="#e69a58"
                        stroke="#e69a58"
                      />
                      {course.rating}
                    </span>
                  </div>

                  <h4 className="text-xl font-bold text-[#17172b] transition group-hover:text-[#d97735]">
                    {course.title}
                  </h4>

                  <div className="mt-4 flex flex-wrap gap-4 text-xs text-gray-500">
                    <span className="flex items-center gap-1.5">
                      <Clock size={15} />
                      {course.duration}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <BookOpen size={15} />
                      {course.lessons} Lessons
                    </span>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#eee7dc] pt-5">
                    <div>
                      <span className="text-xl font-black text-[#17172b]">
                        ₹{course.price.toLocaleString("en-IN")}
                      </span>
                      <span className="ml-2 text-sm text-gray-400 line-through">
                        ₹{course.oldPrice.toLocaleString("en-IN")}
                      </span>
                    </div>

                    <button
                      onClick={() =>
                        navigate(`/courses/${course.id}`, {
                          state: { course },
                        })
                      }
                      className="flex items-center gap-2 rounded-xl bg-[#17172b] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#d97735]"
                    >
                      Explore <ArrowRight size={15} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Products section */}
        <div>
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#d97735]">
                Tools of the Trade
              </p>
              <h3 className="text-2xl font-black text-[#17172b] md:text-3xl">
                Popular Magic Products
              </h3>
              <p className="mt-2 text-sm text-gray-500">
                Discover props and accessories for your next performance.
              </p>
            </div>

            <button
              onClick={() => navigate("/shop")}
              className="group flex items-center gap-2 rounded-xl border border-[#17172b] px-5 py-3 text-sm font-bold text-[#17172b] transition hover:bg-[#17172b] hover:text-white"
            >
              Visit Shop
              <ArrowRight
                size={17}
                className="transition group-hover:translate-x-1"
              />
            </button>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <article
                key={product.id}
                className="group overflow-hidden rounded-2xl border border-[#eee7dc] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-64 overflow-hidden bg-[#eee7dc]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />

                  <span className="absolute left-4 top-4 rounded-full bg-[#17172b] px-3 py-1.5 text-xs font-bold text-white">
                    {product.tag}
                  </span>

                  <button
                    onClick={() => navigate("/shop")}
                    aria-label="View product"
                    className="absolute right-4 top-4 rounded-full bg-white p-2.5 text-[#17172b] shadow-md transition hover:text-[#d97735]"
                  >
                    <Heart size={18} />
                  </button>
                </div>

                <div className="p-6">
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#d97735]">
                      {product.category}
                    </span>

                    <span className="flex items-center gap-1 text-sm font-bold">
                      <Star
                        size={15}
                        fill="#e69a58"
                        stroke="#e69a58"
                      />
                      {product.rating}
                    </span>
                  </div>

                  <h4 className="text-lg font-bold text-[#17172b] transition group-hover:text-[#d97735]">
                    {product.name}
                  </h4>

                  <div className="mt-5 flex items-center justify-between gap-3">
                    <div>
                      <span className="text-xl font-black">
                        ₹{product.price.toLocaleString("en-IN")}
                      </span>
                      <span className="ml-2 text-sm text-gray-400 line-through">
                        ₹{product.oldPrice.toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleAddToCart(product)}
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#d97735] px-4 py-3.5 text-sm font-bold text-white transition hover:bg-[#17172b]"
                  >
                    <ShoppingBag size={17} />
                    Explore Product
                    <ArrowRight size={15} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Bottom banner */}
        <div className="relative mt-20 overflow-hidden rounded-3xl bg-[#17172b] px-6 py-12 text-center text-white md:px-12 md:py-16">
          <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full bg-[#d97735]/20 blur-3xl" />

          <div className="relative">
            <Sparkles
              size={30}
              className="mx-auto mb-5 text-[#e69a58]"
            />

            <h3 className="text-3xl font-black md:text-4xl">
              Your Magical Journey Starts Here.
            </h3>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/60 md:text-base">
              Learn the secrets, practice the art and create experiences
              people will never forget.
            </p>

            <button
              onClick={() => navigate("/courses")}
              className="mt-8 rounded-xl bg-[#d97735] px-7 py-3.5 font-bold text-white transition hover:bg-white hover:text-[#17172b]"
            >
              Start Learning Today
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCollection;
