
import ServiceImg from "../../../Images/Services.jpg"; 

function Services() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 items-center gap-12 px-8 py-20 bg-[#F9EAE6]">
     
      <div className="flex justify-center md:justify-start">
        <img
          src={ServiceImg}
          alt="Services"
          className="w-full max-w-lg h-auto object-contain rounded-xl shadow-md"
        />
      </div>

    
      <div>
        <h2 className="text-4xl font-bold mb-8 text-foreground">Our Services</h2>

        <div className="space-y-6">
       
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <h3 className="text-2xl font-semibold text-primary">Web Development</h3>
            <p className="text-gray-600 mt-2">
              We build fast, responsive, and modern web applications tailored to your needs.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <h3 className="text-2xl font-semibold text-primary">UI/UX Design</h3>
            <p className="text-gray-600 mt-2">
              Crafting user-friendly interfaces with beautiful designs for seamless experiences.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <h3 className="text-2xl font-semibold text-primary">Digital Marketing</h3>
            <p className="text-gray-600 mt-2">
              Helping your brand grow with SEO, social media, and performance-driven strategies.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Services;
