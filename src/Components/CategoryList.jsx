import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function CategoryList({ categories }) {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">Categories</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-1">Shop by Collection</h2>
          </div>
          <a href="#" className="text-sm font-semibold text-indigo-600 hover:text-indigo-800 flex items-center gap-1">
            All categories <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="group relative rounded-2xl overflow-hidden h-72 cursor-pointer shadow-xs hover:shadow-xl transition-all"
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-black/20 to-transparent flex flex-col justify-end p-5 text-white">
                <h3 className="font-bold text-lg leading-tight group-hover:text-indigo-300 transition-colors">
                  {cat.name}
                </h3>
                <p className="text-xs text-gray-300 mt-1">{cat.items}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}