import React from 'react';

const WhyUsSection = () => {
  return (
    <section className="py-16 px-6 text-center bg-black">
      <h2 className="text-3xl font-semibold mb-4">Why Us?</h2>
      <p className="max-w-2xl mx-auto mb-6">
        Did you know? Over 50% of Indians suffer from iron deficiency. Pills are hard to stick with. Syrups taste unpleasant. We’re changing that.
      </p>
      <div className="mx-auto w-64 h-40 bg-gray-900 rounded-lg flex items-center justify-center border border-gray-700">
        <span className="text-gray-500">[Infographic Here]</span>
      </div>
    </section>
  );
};

export default WhyUsSection;