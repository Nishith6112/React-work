import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";



function Testimonials() {
    const [current, setCurrent] = useState(0);

    const testimonials = [
        {
            id: 1,
            name: "John Smith",
            role: "Marketing Director at XYZ Corp",
            text: "We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence.",
        },
        {
            id: 2,
            name: "Emily Johnson",
            role: "CEO OF Dhum Dhadaka Orchestra ",
            text: "The strategies provided by Positivus transformed our digital presence. Their attention to detail and personalized approach have been invaluable in helping us reach our goals.",
        },
        {
            id: 3,
            name: "Michael Brown",
            role: "Founder at Laxmi Cheat Fund",
            text: "Thanks to Positivus, we have built stronger connections with our audience and seen impressive business growth. Their team is highly skilled and reliable.",
        },
        {
            id: 4,
            name: "Sophia Lee",
            role: "Sales Manager at DC CARS",
            text: "From day one, the team at Positivus showed commitment and professionalism. Our marketing campaigns now run more effectively than ever before.",
        },
    ];
    const nextTestimonial = () => {
        setCurrent((prev) => (prev + 1) % testimonials.length);
    };

    const prevTestimonial = () => {
        setCurrent((prev) =>
            prev === 0 ? testimonials.length - 1 : prev - 1
        );
    };

    return (
        <section className="max-w-5xl mx-auto px-4 py-12 font-sans">
            {/* Header */}
            <div className="flex items-start gap-4 mb-8">
                <span className="bg-lime-400 text-black px-3 py-1 rounded-sm font-semibold">
                    Testimonials
                </span>
                <p className="text-sm text-gray-600">
                    Hear from Our Satisfied Clients: Read Our Testimonials <br />
                    to Learn More about Our Digital Marketing Services
                </p>
            </div>


            <div className="bg-[#1a1a1a] text-white rounded-3xl p-8 flex flex-col items-center relative overflow-hidden min-h-[360px]">

                <div
                    className="flex transition-transform duration-500 ease-in-out w-full"
                    style={{ transform: `translateX(-${current * 100}%)` }}
                >
                    {testimonials.map((item) => (
                        <div
                            key={item.id}
                            className="w-full flex-shrink-0 text-center px-6">
                            <p className="border border-lime-400 rounded-2xl px-6 py-6 min-h-[150px] flex items-center justify-center">
                                “{item.text}”
                            </p>
                            <div className="mt-4">
                                <p className="text-lime-400 font-semibold">{item.name}</p>
                                <p className="text-gray-400 text-sm">{item.role}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="flex items-center justify-center gap-4 mt-6 absolute bottom-6 left-0 right-0">
                    <button
                        onClick={prevTestimonial}
                        className="p-2 text-gray-400 hover:text-white">
                        <ChevronLeft size={28} />
                    </button>

                    <div className="flex gap-2">
                        {testimonials.map((_, index) => (
                            <span
                                key={index}
                                className={`w-3 h-3 rounded-full ${index === current ? "bg-lime-400" : "bg-gray-500"
                                    }`}
                            />
                        ))}
                    </div>

                    <button
                        onClick={nextTestimonial}
                        className="p-2 text-gray-400 hover:text-white">
                        <ChevronRight size={28} />
                    </button>
                </div>
            </div>
        </section>
    );
}

export default Testimonials;



// 1. theme changer using [context and zuststand]
// 2.api with crud fetch or axios