import React from "react";

import heroImage from './../../../../src/Images/hero.jpg'

function HeroSection() {
    return (

        <section className="pt-20 bg-[#5E936C]">
            <div className="py-10 ">
                <div className=" px-5">
                    <h1 className="flex font-bold text-6xl ">Welcom to AD.TECH</h1>
                    <p className="flex max-w-lg px-5 py-2">AdTech IT Services empowers businesses with smart and innovative technology solutions designed to drive digital growth.Our expertise ensures seamless IT support, tailored solutions, and trusted partnerships.</p>
                                    
                </div>
                <div className="flex justify-center">
                    <img src={heroImage}
                        alt="heroimg"
                        className="flex max-w-full h-[400px] object-cover " />
                </div>
            </div>
        </section >

    )         
}

export default HeroSection



       