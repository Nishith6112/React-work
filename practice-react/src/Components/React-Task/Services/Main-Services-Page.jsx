import React from "react";

function ServicesPage() {
  return (
    <>
      <div className="bg-[#5E936C] text-center py-30">
      
        <h1 className="text-white font-bold text-4xl mb-4">
          AD.TECH SERVICES
        </h1>
        <p className="text-white text-lg max-w-2xl mx-auto mb-12">
          We provide top-notch digital solutions to help your business thrive.  
          From web and mobile development to cloud computing and cybersecurity,  
          our expert team ensures innovation and security at every step.
        </p>

        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            
   
            <div className="bg-amber-50 shadow-lg rounded-2xl p-8 text-center hover:shadow-2xl transition">
              <h2 className="text-2xl font-bold text-[#5E936C] mb-4">
                Website Services
              </h2>
              <p className="text-gray-600">
                Custom websites designed to deliver performance, scalability, 
                and an engaging user experience for your business growth.
              </p>
            </div>

            <div className="bg-amber-50 shadow-lg rounded-2xl p-8 text-center hover:shadow-2xl transition">
              <h2 className="text-2xl font-bold text-[#5E936C] mb-4">
                Mobile App Services
              </h2>
              <p className="text-gray-600">
                Intuitive and powerful mobile apps built for both iOS and Android 
                platforms with seamless user experience and top performance.
              </p>
            </div>


            <div className="bg-amber-50 shadow-lg rounded-2xl p-8 text-center hover:shadow-2xl transition">
              <h2 className="text-2xl font-bold text-[#5E936C] mb-4">
                Cloud Services
              </h2>
              <p className="text-gray-600">
                Scalable cloud solutions to optimize storage, security, 
                and reliability, ensuring your business runs smoothly 24/7.
              </p>
            </div>

            <div className="bg-amber-50 shadow-lg rounded-2xl p-8 text-center hover:shadow-2xl transition">
              <h2 className="text-2xl font-bold text-[#5E936C] mb-4">
                Cyber Security Services
              </h2>
              <p className="text-gray-600">
                Comprehensive security services protecting your digital 
                assets from threats and ensuring maximum data protection.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ServicesPage;
