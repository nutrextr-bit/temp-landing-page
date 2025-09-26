import React from 'react';

const ProductTeaserSection = () => {
  return (
    <section className="py-16 px-6 bg-black text-center">
      <h2 className="text-3xl font-semibold mb-6">Iron that fits your lifestyle.</h2>
      <ul className="max-w-lg mx-auto text-left space-y-3">
        <li>✔️ Delicious jelly format</li>
        <li>✔️ Gentle on stomach, easy to digest</li>
        <li>✔️ Portable & mess-free</li>
        <li>✔️ Backed by nutritional science</li>
      </ul>
      <p className="text-sm text-gray-400 mt-4">
        Currently in prototype stage. Launching soon.
      </p>
    </section>
  );
};

export default ProductTeaserSection;