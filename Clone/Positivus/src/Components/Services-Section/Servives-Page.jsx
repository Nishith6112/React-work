
function ServicesPage() {
  return (
    <>
      <h1 className="pt-32 text-6xl md:text-7xl text-center font-extrabold bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 text-transparent bg-clip-text">
        Welcome to the Services
      </h1>

      <section className="py-10 px-6 lg:px-20">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-indigo-500 to-red-600 text-transparent bg-clip-text">
            Our Services
          </h2>

          <div className="space-y-12">
          
            <div className="p-10 rounded-3xl bg-gradient-to-r from-indigo-500 to-red-600 text-white shadow-xl hover:scale-105 transition-transform">
              <h3 className="text-2xl font-semibold mb-4">Search Engine Optimization</h3>
              <p className="text-base leading-relaxed opacity-90">
                Improve your website’s visibility on search engines and drive organic traffic
                with our tailored SEO strategies.
              </p>
            </div>

           
            <div className="relative p-10 rounded-3xl bg-gradient-to-r from-gray-700 to-lime-500 text-gray-900 shadow-xl hover:scale-105 transition-transform">
              <h3 className="text-2xl font-semibold mb-4 text-white">Paid Advertising</h3>
              <p className="text-base leading-relaxed opacity-90 text-white">
                Maximize ROI with targeted ad campaigns designed to reach the right audience at
                the right time.
              </p>
            </div>

            <div className="relative p-10 rounded-3xl bg-gradient-to-r from-gray-900 to-fuchsia-600 text-white shadow-xl hover:scale-105 transition-transform">
              <h3 className="text-2xl font-semibold mb-4">Social Media Marketing</h3>
              <p className="text-base leading-relaxed opacity-90">
                Build your brand presence and engage with your audience across major social
                media platforms.
              </p>
            </div>

            <div className="relative p-10 rounded-3xl bg-gradient-to-r from-rose-600 to-amber-500 text-white shadow-xl hover:scale-105 transition-transform">
              <h3 className="text-2xl font-semibold mb-4">Email Marketing</h3>
              <p className="text-base leading-relaxed opacity-90">
                Stay connected with your customers and boost conversions through personalized
                email campaigns.
              </p>
            </div>

            <div className="relative p-10 rounded-3xl bg-gradient-to-r from-slate-950 to-red-500 text-white shadow-xl hover:scale-105 transition-transform">
              <h3 className="text-2xl font-semibold mb-4">Content Creation</h3>
              <p className="text-base leading-relaxed opacity-90">
                Deliver high-quality content that resonates with your audience and strengthens
                your brand authority.
              </p>
            </div>
            
            <div className="relative p-10 rounded-3xl bg-gradient-to-r from-green-950 to-blue-500 text-white shadow-xl hover:scale-105 transition-transform">
              <h3 className="text-2xl font-semibold mb-4">Analytics and Tracking</h3>
              <p className="text-base leading-relaxed opacity-90">
                Measure performance, track KPIs, and gain actionable insights to optimize your
                marketing efforts.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default ServicesPage;

