import React from 'react';

const ParticipateSection = () => {
  return (
    <section id="research" className="py-16 px-6 text-center bg-black">
      <h2 className="text-3xl font-semibold mb-4">
        Help Us Shape the Future of Nutrition.
      </h2>
      <p className="max-w-2xl mx-auto mb-6">
        We’re conducting surveys and interviews to design the perfect iron-enhancing jelly. Your feedback can make a difference.
      </p>
      <div className="flex justify-center gap-4">
        <a
          href="#"
          className="bg-red-600 text-white px-6 py-3 rounded-lg shadow-md font-medium"
        >
          Take the Survey
        </a>
        <a
          href="#"
          className="bg-white text-black px-6 py-3 rounded-lg shadow-md font-medium border"
        >
          Book a Quick Interview
        </a>
      </div>
    </section>
  );
};

export default ParticipateSection;