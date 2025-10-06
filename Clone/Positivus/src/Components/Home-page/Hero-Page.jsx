import React from "react";

import Speaker from "./../../images/Speaker.png"; 

function Hero() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between px-8 py-16">
     
          
      <div className="md:w-1/2 space-y-6">
        <h1 className="text-4xl md:text-5xl pt-10 font-bold leading-tight">
          Navigating the <br /> digital landscape <br /> for success
        </h1>
        <p className="text-gray-600 max-w-md">
          Our digital marketing agency helps businesses grow and succeed online
          through a range of services including SEO, PPC, social media
          marketing, and content creation.
        </p>
        <button className="bg-black text-white px-6 py-3 rounded-lg hover:opacity-90">
          Book a consultation
        </button>
      </div>
  
          <div className="pt-10 relative md:w-1/2 flex justify-center mt-12 md:mt-0">
        <img
          src={Speaker}
          alt="Megaphone Illustration"
          className="max-w-sm md:max-w-md"
        />

      </div>
    </section>
  );
}

export default Hero;
