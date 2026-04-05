import React from "react";
import NewsletterImg from "../assets/img/banner/b14.png";

const Newsletter = () => {
  return (
    // Section wrapper with top and bottom padding

    <section className="py-6">

      {/* Newsletter container with background image and color */}
      <div
        className="w-full sm:h-36 h-40 bg-cover bg-center flex flex-col justify-center text-white bg-[#041e42]"
        style={{ backgroundImage: `url(${NewsletterImg})` }}
      >
        {/* Flex container for text and input/button */}

        <div className="flex md:flex-row flex-col justify-between px-4 items-center gap-4 md:gap-0">
          
          {/* Newsletter text */}
          <div>
            <h1 className="text-lg md:text-xl font-bold md:text-left">
              Sign Up For Newsletter
            </h1>
            <p>
              Get E-mail Updates about our latest shop and{" "}
              <span className="text-yellow-400">special offer</span>
            </p>
          </div>

          {/* Input and Sign Up button */}
          
          <div className="flex w-full md:w-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="py-2 px-4 rounded-l-md outline-none border-2"
            />
            <button className="bg-green-500 text-white py-2 px-4 rounded-r-md hover:bg-green-700 transition-transform duration-300 cursor-pointer">
              Sign Up
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;