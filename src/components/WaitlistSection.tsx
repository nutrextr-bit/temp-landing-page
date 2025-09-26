"use client";   

import React, { useState } from 'react';

const WaitlistSection = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });
  const [message, setMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        setMessage('Thank you for joining the waitlist!');
        setFormData({ name: '', email: '', phone: '' });
      } else {
        setMessage('Something went wrong. Please try again.');
      }
    } catch (error) {
      console.error(error);
      setMessage('An error occurred. Please try again later.');
    }
  };

  return (
    <section id="waitlist" className="py-16 px-6 bg-black text-center">
      <h2 className="text-3xl font-semibold mb-4">
        Be the first to know when Nutrextr launches.
      </h2>
      <p className="mb-6">
        Early supporters get exclusive first access and free trial samples.
      </p>
      <form className="max-w-md mx-auto space-y-4" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Name"
          className="w-full px-4 py-3 border rounded-lg bg-gray-900 border-gray-700 text-white placeholder-gray-500"
        />
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email"
          className="w-full px-4 py-3 border rounded-lg bg-gray-900 border-gray-700 text-white placeholder-gray-500"
        />
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="Phone (optional)"
          className="w-full px-4 py-3 border rounded-lg bg-gray-900 border-gray-700 text-white placeholder-gray-500"
        />
        <button className="w-full bg-red-600 text-white py-3 rounded-lg font-medium">
          Join the Waitlist
        </button>
      </form>
      {message && <p className="mt-4 text-green-500">{message}</p>}
    </section>
  );
};

export default WaitlistSection;