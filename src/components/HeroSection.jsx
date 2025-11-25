// src/components/HeroSection.jsx
import React from "react";

const HeroSection = () => {
  return (
    <section className="bg-pink-50 flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-20">
      <div className="md:w-1/2">
        <h2 className="text-4xl font-bold text-pink-600 mb-4">
          Sweet Moments, Freshly Baked
        </h2>
        <p className="text-gray-700 mb-6">
          Discover our delicious bakery treats, crafted with love and the finest ingredients.
        </p>
        <button className="bg-pink-600 text-white px-6 py-2 rounded-lg hover:bg-pink-500 transition">
          Order Now
        </button>
      </div>
      <div className="md:w-1/2 mt-8 md:mt-0">
        <img
          src="/images/hero-cake.jpg"
          alt="Hero Cake"
          className="rounded-lg shadow-lg"
        />
      </div>
    </section>
  );
};

export default HeroSection;
