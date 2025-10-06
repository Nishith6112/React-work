import React from "react";
import illustration from "./../../images/IllustrationCropped.png";

function ContactUs() {
    return (
        <section className="px-6 md:px-12 lg:px-24 py-12">
            {/* Heading */}
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-8">
                <h2 className="text-2xl font-bold">
                    <span className="bg-[#B9FF66] px-2 py-1 rounded">Contact Us</span>
                </h2>
                <p className="text-gray-600">
                    Connect with Us: Let’s Discuss Your Digital Marketing Needs
                </p>
            </div>

            {/* Form + Illustration */}
            <div className="bg-gray-100 rounded-2xl p-6 md:p-10 flex flex-col md:flex-row items-stretch gap-10">

                {/* Left side form */}
                <form className="flex-1 flex flex-col gap-4 w-full">
                    {/* Radio buttons */}
                    <div className="flex gap-6 mb-4">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="radio"
                                name="contactType"
                                defaultChecked
                                className="accent-[#B9FF66]"
                            />
                            <span>Say Hi</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="radio"
                                name="contactType"
                                className="accent-[#B9FF66]"
                            />
                            <span>Get a Quote</span>
                        </label>
                    </div>

                    {/* Name */}
                    <div>
                        <label className="block mb-1 font-medium">Name</label>
                        <input
                            type="text"
                            placeholder="Name"
                            className="w-full border rounded-lg px-4 py-2 focus:outline-none "
                        />
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block mb-1 font-medium">Email*</label>
                        <input
                            type="email"
                            placeholder="Email"
                            required
                            className="w-full border rounded-lg px-4 py-2 focus:outline-none "
                        />
                    </div>

                    {/* Message */}
                    <div>
                        <label className="block mb-1 font-medium">Message*</label>
                        <textarea
                            placeholder="Message"
                            rows="4"
                            required
                            className="w-full border rounded-lg px-4 py-2 focus:outline-none  "
                        ></textarea>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="bg-black text-white py-3 rounded-lg mt-4 hover:bg-gray-800 transition"
                    >
                        Send Message
                    </button>
                </form>


                <div className="flex-1 flex justify-end items-center">
                    <img
                        src={illustration}
                        alt="Contact Illustration"
                        className="max-w-[250px] md:max-w-[350px] object-contain h-[400px]"
                    />
                </div>
            </div>
        </section>
    );
}

export default ContactUs;
