import React from "react";
import seoImg from "./../../images/seo.png";
import payPerClick from "./../../images/payperclick.png";
import socialImg from "./../../images/socialmediamarketing.png";
import emailImg from "./../../images/email-marketing.png";
import contentImg from "./../../images/content creation.png";
import analyticsImg from "./../../images/analytics&TRACKING.png";

function Services() {
  const services = [
      {
          title: "Search engine optimization",
          img: seoImg,
          bg: "bg-gray-100",
          gLearnMore: "bg-black"
      },
      {
          title: "Pay-per-click advertising",
          img: payPerClick,
          bg: "bg-[#B9FF66]",
          bgLearnMore: "bg-black"
      },
      {
          title: "Social Media Marketing",
          img: socialImg,
          bg: "bg-black text-white",
          bgLearnMore: "bg-white"
      },
      {
          title: "Email Marketing",
          img: emailImg,
          bg: "bg-gray-100",
          bgLearnMore: "bg-black"
      },
      {
          title: "Content Creation",
          img: contentImg,
          bg: "bg-[#B9FF66]",
          bgLearnMore: "bg-black"
      },
      {
          title: "Analytics and Tracking",
          img: analyticsImg,
          bg: "bg-black text-white",
          bgLearnMore: "bg-white"
      },
  ];

  return (
    <section className="px-6 md:px-12 lg:px-24 py-6">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row items-start gap-6 mb-8">
        <h2 className="text-2xl font-bold">
          <span className="bg-[#B9FF66] px-2 py-1 rounded">Services</span>
        </h2>
        <p className="text-gray-600 max-w-xl">
          At our digital marketing agency, we offer a range of services to help
          businesses grow and succeed online. These services include:
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2">
        {services.map((service, idx) => (
          <div
            key={idx}
            className={`${service.bg} rounded-2xl p-6 flex justify-between items-center min-h-[250px] w-full`}
          >
            <div className="flex flex-col justify-between h-full">
              <h3 className="text-lg font-semibold">{service.title}</h3>
              <button className="flex items-center gap-2 text-sm font-medium hover:underline mt-6">
                <span>Learn more</span>
                <span
                  className={`${service.bgLearnMore} text-white rounded-full aspect-square w-5 flex items-center justify-center`}
                >
                  ↗
                </span>
              </button>
            </div>
            <img src={service.img} alt={service.title} className="h-24 w-24 object-contain" />
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;
