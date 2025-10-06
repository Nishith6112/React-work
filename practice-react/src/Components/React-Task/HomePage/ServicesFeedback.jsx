import React from "react";

function ServicesFeedback() {
    return (
            <section className="bg-[#5E936C] py-16 px-6">
      <h2 className="text-3xl font-bold text-center text-[#5E936C] mb-10">
        What Our Clients Say
      </h2>

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-8">

        <div className="bg-amber-50 shadow-lg rounded-2xl p-6 hover:shadow-2xl transition border-2">
          <h3 className="text-xl font-semibold text-[#5E936C] mb-2">
            Website Services
          </h3>
          <p className="text-gray-600 italic mb-4">
            "The website AD.TECH built for us is fast, responsive, and looks
            amazing. Our traffic and conversions have improved significantly!"
          </p>
          <p className="text-sm font-medium text-gray-800">- Nishith Raval</p>
        </div>


        <div className="bg-amber-50 shadow-lg rounded-2xl p-6 hover:shadow-2xl transition border-2">
          <h3 className="text-xl font-semibold text-[#5E936C] mb-2">
            Mobile App Services
          </h3>
          <p className="text-gray-600 italic mb-4">
            "Our mobile app exceeded expectations! The UI is smooth, and
            performance is top-notch. Customers love using it daily."
          </p>
          <p className="text-sm font-medium text-gray-800">- M.Gandhi</p>
        </div>


        <div className="bg-amber-50 shadow-lg rounded-2xl p-6 hover:shadow-2xl transition border-2">
          <h3 className="text-xl font-semibold text-[#5E936C] mb-2">
            Cloud Services
          </h3>
          <p className="text-gray-600 italic mb-4">
            "Their cloud solutions streamlined our workflow. We now have secure,
            scalable storage and zero downtime!"
          </p>
          <p className="text-sm font-medium text-gray-800">- PM.Modi</p>
        </div>

 
        <div className="bg-amber-50 shadow-lg rounded-2xl p-6 hover:shadow-2xl transition border-2">
          <h3 className="text-xl font-semibold text-[#5E936C] mb-2">
            Cyber Security Services
          </h3>
          <p className="text-gray-600 italic mb-4">
            "We feel much safer with AD.TECH’s cybersecurity services. Their
            team is proactive and always on top of threats."
          </p>
          <p className="text-sm font-medium text-gray-800">- Tony Stark</p>
        </div>

      </div>
    </section>
    )

}
export default ServicesFeedback