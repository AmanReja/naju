import React from 'react';

export default function Newsletter() {
  return (
    <section className="bg-gray-100 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">Join the Nova Club</h2>
        <p className="mt-2 text-sm sm:text-base text-gray-600">
          Subscribe to get special discounts, free giveaway access, and insider updates.
        </p>
        <form onSubmit={(e) => e.preventDefault()} className="mt-6 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input
            type="email"
            placeholder="Enter your email"
            required
            className="flex-1 px-4 py-3 rounded-xl bg-white border border-gray-200 focus:outline-none focus:border-indigo-500 text-sm"
          />
          <button
            type="submit"
            className="bg-indigo-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-indigo-700 transition text-sm whitespace-nowrap"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}