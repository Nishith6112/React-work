import React from "react";
import illustration from "../../images/getfreepraposal.png"; // <-- put your image in src/assets/

function CaseStudies() {
    return (
        <section className="px-6 lg:px-20 py-16">

            <div className="bg-gray-100 p-10 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-8">
                <div>
                    <h2 className="text-2xl md:text-3xl font-bold mb-3">
                        Let’s make things happen
                    </h2>
                    <p className="text-gray-600 mb-6">
                        Contact us today to learn more about how our digital marketing
                        services can help your business grow and succeed online.
                    </p>
                    <button className="bg-black text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-800 transition">
                        Get your free proposal
                    </button>
                </div>

                <div className="flex-shrink-0">
                    <img
                        src={illustration}
                        alt="Illustration"
                        className="w-48 md:w-64 lg:w-80 object-contain"
                    />
                </div>
            </div>

            {/* Case Studies Section */}
            <div className="mt-20">
                <div className="flex items-center gap-4 mb-10">
                    <span className="bg-[#B9FF66] px-3 py-1 rounded-lg font-bold">
                        Case Studies
                    </span>
                    <p className="text-gray-600">
                        Explore Real-Life Examples of Our Proven Digital Marketing Success
                        through Our Case Studies
                    </p>
                </div>

                {/* Case Study Cards */}
                <div className="bg-gray-900 text-white p-6 rounded-2xl flex flex-col md:flex-row">
                 
                    <div className="flex-1 p-6">
                        <p className="mb-4 text-gray-300">
                            For a local restaurant, we implemented a targeted PPC campaign
                            that resulted in a 50% increase in website traffic and a 25%
                            increase in sales.
                        </p>
                        <button className="text-[#B9FF66] flex items-center gap-2 hover:underline">
                            Learn more <span>→</span>
                        </button>
                    </div>

                    <div className="hidden md:block w-px bg-gray-700"></div>

                
                    <div className="flex-1 p-6">
                        <p className="mb-4 text-gray-300">
                            For a B2B software company, we developed an SEO strategy that
                            resulted in a first page ranking for key keywords and a 200%
                            increase in organic traffic.
                        </p>
                        <button className="text-[#B9FF66] flex items-center gap-2 hover:underline">
                            Learn more <span>→</span>
                        </button>
                    </div>

               
                    <div className="hidden md:block w-px bg-gray-700"></div>

                 
                    <div className="flex-1 p-6">
                        <p className="mb-4 text-gray-300">
                            For a national retail chain, we created a social media marketing
                            campaign that increased followers by 25% and generated a 20%
                            increase in online sales.
                        </p>
                        <button className="text-[#B9FF66] flex items-center gap-2 hover:underline">
                            Learn more <span>→</span>
                        </button>
                    </div>
                </div>


            </div>
        </section>
    );
}

export default CaseStudies;
