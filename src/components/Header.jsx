import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-white shadow">
      <div className="container flex items-center justify-between py-4">
        <Link to="/" className="flex items-center gap-3">
          <img src="/src/assets/logo.png" alt="logo" className="h-10" />
          <span className="font-bold text-lg">GetTogether Clone</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <a href="#curriculum" className="text-gray-700 hover:text-black">Curriculum</a>
          <a href="#instructors" className="text-gray-700 hover:text-black">Instructors</a>
          <a href="#testimonials" className="text-gray-700 hover:text-black">Reviews</a>
          <a href="#signup" className="bg-indigo-600 text-white px-4 py-2 rounded">Enroll Free</a>
        </nav>

        <div className="md:hidden">
          <button aria-label="open menu" className="text-gray-700">☰</button>
        </div>
      </div>
    </header>
  );
}
