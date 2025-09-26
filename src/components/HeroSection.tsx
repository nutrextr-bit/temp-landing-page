import React from 'react';

const HeroSection = () => {
  return (
    <section className="bg-gradient-to-r from-gray-900 to-gray-800 text-center py-20 px-6">
      <h1 className="text-4xl md:text-6xl font-bold mb-4">
        Nutrextr — Iron Made Simple, Delicious & Effective.
      </h1>
      <p className="text-lg md:text-xl mb-6">
        We’re developing a new way to fight iron deficiency through nutraceutical jellies. Tasty. Portable. Science-backed.
      </p>
      <div className="flex justify-center gap-4">
        <a
          href="#waitlist"
          className="bg-white text-black px-6 py-3 rounded-lg shadow-md font-medium"
        >
          Join the Waitlist
        </a>
        <a
          href="#research"
          className="bg-red-600 text-white px-6 py-3 rounded-lg shadow-md font-medium"
        >
          Be Part of Our Research
        </a>
      </div>
      <div className="mt-8">
        <div className="bg-gray-900 shadow-lg rounded-lg w-64 h-40 mx-auto flex items-center justify-center border border-gray-700">
          <span className="text-gray-500">[Product Render Here]</span>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;