import React from "react";

function ContactUs() {
  


  
    return(
    
         <div className="min-h-screen flex items-center justify-center bg-[#5E936C] p-6">
            <div className="w-full max-w-lg bg-amber-50 shadow-lg rounded-2xl p-8">
                
            
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Contact Us - <span className="text-black-600">AD.TECH</span>
        </h1>

        <form>
                    
          <div className="py-4">
            <label className="block text-gray-700 font-medium mb-2">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              required
              className="w-full px-4 py-2 border rounded-lg focus:outline-none "
            />
          </div>

          <div className="py-4">
            <label className="block text-gray-700 font-medium mb-2">
              Email
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              required
              className="w-full px-4 py-2 border rounded-lg focus:outline-none "
            />
          </div>

          <div className="py-4">
            <label className="block text-gray-700 font-medium mb-2">
              Message
            </label>
            <textarea
              name="message"
              placeholder="Write your message...."
              required
              rows="4"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none "
            />
          </div>

                    
        <div className="py-4">
          <button
            type="submit"
            className="w-full bg-[#5E936C] text-white font-semibold py-4 px-4 rounded-lg hover:bg-[#67C090]">
            Send Message
            </button>
            </div>
        </form>
      </div>
    </div>
    )
}

export default ContactUs