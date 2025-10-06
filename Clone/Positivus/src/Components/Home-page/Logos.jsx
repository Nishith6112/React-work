import React from "react";
import amazon from "./../../images/Amazonlogo.png";
import dribbble from "./../../images/dribblelogo.png";
import hubspot from "./../../images/Hubspotlogo.png";
import notion from "./../../images/Notionlogo.png";
import netflix from "./../../images/Netfliixlogo.png";
import zoom from "./../../images/Zoomlogo.png";

function Brands() {
  const logos = [
    { src: amazon, alt: "Amazon" },
    { src: dribbble, alt: "Dribbble" },
    { src: hubspot, alt: "HubSpot" },
    { src: notion, alt: "Notion" },
    { src: netflix, alt: "Netflix" },
    { src: zoom, alt: "Zoom" },
  ];

  return (
    <section className="flex flex-wrap justify-center items-center gap-10 py-10 px-8 ">
      {logos.map((logo, idx) => (
        <img
          key={idx}
          src={logo.src}
          alt={logo.alt}
          className="h-8 object-contain grayscale hover:grayscale-0 transition"
        />
      ))}
    </section>
  );
}

export default Brands;
