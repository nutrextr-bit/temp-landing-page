import React from "react";
import HeroSection from "../components/HeroSection";
import WhyUsSection from "../components/WhyUsSection";
import AboutSection from "../components/AboutSection";
import ProductTeaserSection from "../components/ProductTeaserSection";
import ParticipateSection from "../components/ParticipateSection";
import WaitlistSection from "../components/WaitlistSection";

export default function App() {
  return (
    <div className="font-sans bg-black text-white">
      <HeroSection />
      <WhyUsSection />
      <AboutSection />
      <ProductTeaserSection />
      <ParticipateSection />
      <WaitlistSection />
    </div>
  );
}
