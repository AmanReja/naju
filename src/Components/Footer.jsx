import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400 py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-white text-base font-bold mb-4">naju</h3>
          <p className="text-xs leading-relaxed text-gray-400">
            Curated everyday products, electronics, and wardrobe essentials designed for modern lifestyles.
          </p>
          <div className="mt-4">
            <p className="text-xs text-gray-500 mb-1">Contact Us</p>
            <a
              href="tel:+919876543210"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-300 hover:text-white transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-3.5 h-3.5"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              +91 8145578452
            </a>
          </div>
        </div>
        <div>
          <h4 className="text-white text-sm font-semibold mb-3">Shop</h4>
          <ul className="space-y-2 text-xs">
            <li><a href="#" className="hover:text-white transition">Electronics</a></li>
            <li><a href="#" className="hover:text-white transition">Clothing & Accessories</a></li>
            <li><a href="#" className="hover:text-white transition">Home Living</a></li>
            <li><a href="#" className="hover:text-white transition">Discounts</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white text-sm font-semibold mb-3">Customer Service</h4>
          <ul className="space-y-2 text-xs">
            <li><a href="#" className="hover:text-white transition">Shipping Policy</a></li>
            <li><a href="#" className="hover:text-white transition">Returns & Exchanges</a></li>
            <li><a href="#" className="hover:text-white transition">Track Order</a></li>
            <li><a href="#" className="hover:text-white transition">Help & FAQs</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white text-sm font-semibold mb-3">Company</h4>
          <ul className="space-y-2 text-xs">
            <li><a href="#" className="hover:text-white transition">About Us</a></li>
            <li><a href="#" className="hover:text-white transition">Careers</a></li>
            <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white transition">Terms of Service</a></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 pt-6 border-t border-gray-800 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} Naju Inc. All rights reserved.
      </div>
    </footer>
  );
}