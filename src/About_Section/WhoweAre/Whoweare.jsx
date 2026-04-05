import React from "react";
import whoweareImg from "../../assets/img/about/a6.jpg";
import { FaCode, FaLightbulb, FaUsers } from "react-icons/fa";

const Whoweare = () => {
  return (
    <section className="w-full py-14 bg-gray-50">
      <div className="flex flex-col md:flex-row justify-center items-center gap-10 max-w-7xl mx-auto px-4">
        
        {/* Image */}
        <div className="w-full md:w-1/2 overflow-hidden rounded-2xl shadow-lg">
          <img
            src={whoweareImg}
            alt="Who we are"
            className="w-full h-full object-cover hover:scale-105 transition duration-500"
          />
        </div>

        {/* Content */}
        <div className="w-full md:w-1/2">
          
          {/* Heading */}
          <h1 className="text-3xl md:text-5xl font-bold mb-4 text-center md:text-left">
            Who We Are
          </h1>

          {/* Paragraph */}
          <p className="text-gray-600 leading-relaxed text-sm sm:text-base mb-6 text-justify">
            We are a team of passionate developers and designers dedicated to creating 
            innovative digital solutions. Our mission is to deliver high-quality products 
            that empower businesses and individuals to grow, adapt, and succeed in a 
            fast-changing digital world.
          </p>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6 text-center">
            
            <div className="p-4 bg-white rounded-xl shadow hover:shadow-md transition">
              <FaCode className="mx-auto text-2xl text-blue-500 mb-2" />
              <p className="text-sm font-medium">Clean Code</p>
            </div>

            <div className="p-4 bg-white rounded-xl shadow hover:shadow-md transition">
              <FaLightbulb className="mx-auto text-2xl text-yellow-500 mb-2" />
              <p className="text-sm font-medium">Creative Ideas</p>
            </div>

            <div className="p-4 bg-white rounded-xl shadow hover:shadow-md transition">
              <FaUsers className="mx-auto text-2xl text-green-500 mb-2" />
              <p className="text-sm font-medium">Team Work</p>
            </div>

          </div>

          {/* Marquee */}
          <div className="overflow-hidden whitespace-nowrap border-t pt-4">
            <div className="animate-marquee inline-block text-sm sm:text-base md:text-lg font-medium text-gray-700">
              We build scalable apps • We design user-friendly interfaces • We deliver quality solutions • 
              We build scalable apps • We design user-friendly interfaces • We deliver quality solutions
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Whoweare;