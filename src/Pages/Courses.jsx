
import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Clock,
  Users,
  Star,
  ArrowRight,
  PlayCircle,
  Sparkles,
  Filter,
  BookOpen,
} from "lucide-react";

const courses = [
  {
    id: 1,
    title: "The Art of Close-Up Magic",
    category: "Close-Up Magic",
    level: "Beginner",
    duration: "6 Weeks",
    lessons: 24,
    students: "2.4K",
    rating: 4.9,
    price: 1499,
    oldPrice: 2499,
    image:
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=900",
    description:
      "Learn amazing close-up tricks, card techniques and everyday object illusions.",
    tag: "Bestseller",
  },
  {
    id: 2,
    title: "Professional Card Mastery",
    category: "Card Magic",
    level: "Intermediate",
    duration: "8 Weeks",
    lessons: 32,
    students: "1.8K",
    rating: 4.8,
    price: 1999,
    oldPrice: 2999,
    image:
      "https://images.unsplash.com/photo-1606167668584-78701c57f13d?w=900",
    description:
      "Master card controls, flourishes, forces and powerful card routines.",
    tag: "Popular",
  },
  {
    id: 3,
    title: "Mentalism & Mind Reading",
    category: "Mentalism",
    level: "Advanced",
    duration: "10 Weeks",
    lessons: 40,
    students: "980",
    rating: 4.9,
    price: 2499,
    oldPrice: 3499,
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900",
    description:
      "Explore psychological techniques, predictions and mind-reading performances.",
    tag: "Advanced",
  },
  {
    id: 4,
    title: "Magic for Beginners",
    category: "Beginner Magic",
    level: "Beginner",
    duration: "4 Weeks",
    lessons: 16,
    students: "3.2K",
    rating: 5.0,
    price: 999,
    oldPrice: 1499,
    image:
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=900",
    description:
      "Start your magic journey with simple tricks and confidence-building routines.",
    tag: "Start Here",
  },
  {
    id: 5,
    title: "Stage Magic & Illusions",
    category: "Stage Magic",
    level: "Advanced",
    duration: "12 Weeks",
    lessons: 48,
    students: "760",
    rating: 4.8,
    price: 2999,
    oldPrice: 3999,
    image:
      "https://images.unsplash.com/photo-1503095396549-807759245b35?w=900",
    description:
      "Build stage presence and learn how to perform unforgettable magic shows.",
    tag: "Professional",
  },
  {
    id: 6,
    title: "Street Magic Performance",
    category: "Street Magic",
    level: "Intermediate",
    duration: "6 Weeks",
    lessons: 22,
    students: "1.1K",
    rating: 4.9,
    price: 1799,
    oldPrice: 2499,
    image:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=900",
    description:
      "Learn audience interaction, presentation and practical street magic routines.",
    tag: "Trending",
  },
];

const categories = [
  "All Courses",
  "Beginner Magic",
  "Card Magic",
  "Close-Up Magic",
  "Mentalism",
  "Stage Magic",
  "Street Magic",
];

const Courses = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Courses");
  const [activeLevel, setActiveLevel] = useState("All Levels");

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const matchesSearch =
        course.title.toLowerCase().includes(search.toLowerCase()) ||
        course.description.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        activeCategory === "All Courses" ||
        course.category === activeCategory;

      const matchesLevel =
        activeLevel === "All Levels" || course.level === activeLevel;

      return matchesSearch && matchesCategory && matchesLevel;
    });
  }, [search, activeCategory, activeLevel]);

  return (
    <div className="min-h-screen bg-[#f8f6f0] text-[#17172b]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#17172b] px-5 py-20 text-white md:py-28">
        <div className="absolute -right-20 -top-28 h-96 w-96 rounded-full bg-[#d97735]/20 blur-3xl" />
        <div className="absolute -bottom-32 left-10 h-72 w-72 rounded-full bg-[#d97735]/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d97735]/40 bg-[#d97735]/10 px-4 py-2 text-sm text-[#f2b77f]">
              <Sparkles size={16} />
              Learn. Practice. Amaze.
            </div>

            <h1 className="max-w-2xl text-4xl font-black leading-tight md:text-6xl">
              Learn the Art of
              <span className="block text-[#e69a58]">Impossible.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-white/65 md:text-lg">
              From your first card trick to professional stage performances,
              discover courses designed to turn your curiosity into magical
              skills.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#all-courses"
                className="inline-flex items-center gap-2 rounded-xl bg-[#d97735] px-6 py-3.5 font-bold text-white transition hover:bg-[#c5672b]"
              >
                Explore Courses <ArrowRight size={18} />
              </a>
              <div className="flex items-center gap-3 px-2">
                <div className="flex -space-x-2">
                  {["A", "M", "R"].map((letter) => (
                    <div
                      key={letter}
                      className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#17172b] bg-[#e7c49e] text-sm font-bold text-[#17172b]"
                    >
                      {letter}
                    </div>
                  ))}
                </div>
                <span className="text-sm text-white/70">
                  Join 10,000+ learners
                </span>
              </div>
            </div>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1000"
              alt="Magic learning"
              className="h-[340px] w-full rounded-3xl object-cover shadow-2xl md:h-[440px]"
            />
            <div className="absolute -bottom-5 left-5 rounded-2xl bg-white p-4 text-[#17172b] shadow-xl md:left-8">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-[#f8e7d6] p-3 text-[#d97735]">
                  <PlayCircle size={25} />
                </div>
                <div>
                  <p className="font-bold">Learn at your pace</p>
                  <p className="text-xs text-gray-500">
                    Video lessons & practical training
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-[#e8e1d6] bg-white px-5 py-8">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-7 text-center md:grid-cols-4">
          {[
            ["10K+", "Students"],
            ["50+", "Expert Lessons"],
            ["20+", "Magic Courses"],
            ["4.9/5", "Student Rating"],
          ].map(([number, label]) => (
            <div key={label}>
              <h3 className="text-3xl font-black text-[#17172b]">{number}</h3>
              <p className="mt-1 text-sm text-gray-500">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Course listing */}
      <section id="all-courses" className="mx-auto max-w-7xl px-5 py-16 md:py-20">
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#d97735]">
              Find Your Magic
            </p>
            <h2 className="text-3xl font-black md:text-4xl">
              Explore Our Courses
            </h2>
            <p className="mt-3 text-gray-500">
              Choose a skill and start creating moments of wonder.
            </p>
          </div>

          <div className="flex w-full items-center gap-3 rounded-xl border border-[#e5ded3] bg-white px-4 py-3 md:max-w-sm">
            <Search size={19} className="text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search magic courses..."
              className="w-full bg-transparent text-sm outline-none"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="mb-6 flex gap-2 overflow-x-auto pb-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                activeCategory === category
                  ? "bg-[#17172b] text-white"
                  : "border border-[#e5ded3] bg-white text-gray-600 hover:border-[#d97735] hover:text-[#d97735]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Level filter */}
        <div className="mb-8 flex items-center gap-3">
          <Filter size={17} className="text-[#d97735]" />
          <span className="text-sm font-semibold text-gray-600">Level:</span>
          <select
            value={activeLevel}
            onChange={(e) => setActiveLevel(e.target.value)}
            className="rounded-lg border border-[#e5ded3] bg-white px-3 py-2 text-sm outline-none"
          >
            <option>All Levels</option>
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Advanced</option>
          </select>
        </div>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCourses.map((course) => (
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
                <span className="absolute bottom-4 right-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-[#17172b]">
                  {course.level}
                </span>
              </div>

              <div className="p-6">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#d97735]">
                    {course.category}
                  </span>
                  <span className="flex items-center gap-1 text-sm font-bold text-[#17172b]">
                    <Star size={15} fill="#e69a58" stroke="#e69a58" />
                    {course.rating}
                  </span>
                </div>

                <h3 className="text-xl font-bold transition group-hover:text-[#d97735]">
                  {course.title}
                </h3>
                <p className="mt-3 min-h-[48px] text-sm leading-6 text-gray-500">
                  {course.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-4 border-b border-[#eee7dc] pb-5 text-xs text-gray-500">
                  <span className="flex items-center gap-1.5">
                    <Clock size={15} /> {course.duration}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <BookOpen size={15} /> {course.lessons} Lessons
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Users size={15} /> {course.students} Students
                  </span>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-xl font-black">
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
                    className="flex items-center gap-2 rounded-xl bg-[#d97735] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#17172b]"
                  >
                    View <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <div className="rounded-2xl border border-dashed border-[#d9cfc0] py-16 text-center">
            <Search className="mx-auto mb-3 text-gray-400" size={32} />
            <h3 className="text-lg font-bold">No courses found</h3>
            <p className="mt-2 text-sm text-gray-500">
              Try another search or select a different category.
            </p>
            <button
              onClick={() => {
                setSearch("");
                setActiveCategory("All Courses");
                setActiveLevel("All Levels");
              }}
              className="mt-5 font-bold text-[#d97735]"
            >
              Clear filters
            </button>
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="mx-5 mb-16 overflow-hidden rounded-3xl bg-[#17172b] px-6 py-14 text-center text-white md:mx-auto md:max-w-7xl md:py-16">
        <Sparkles className="mx-auto mb-4 text-[#e69a58]" size={30} />
        <h2 className="text-3xl font-black md:text-4xl">
          Ready to Create Some Wonder?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/60 md:text-base">
          Start learning today and bring a little magic into every moment.
        </p>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="mt-7 rounded-xl bg-[#d97735] px-7 py-3.5 font-bold text-white transition hover:bg-[#c5672b]"
        >
          Find Your Course
        </button>
      </section>
    </div>
  );
};

export default Courses;
