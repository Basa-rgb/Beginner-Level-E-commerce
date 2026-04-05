import React from "react";
import HeroImg from "../assets/img/hero4.png";
import BtnImg from "../assets/img/button.png";
const Hero = () => {
  return (
    <section
      id="home"
      className="flex flex-col md:flex-row justify-center items-center min-h-screen gap-6 px-6 md:px-12 pt-20 bg-[#D9DCE3]"
    >
      {/* Left Content */}

      <div className="flex-1">
        <h1 className="text-lg font-semibold text-black ">Trade-in-offer</h1>
        <h1 className="text-3xl md:text-5xl font-bold leading-tight">
          Super Value deals <br />{" "}
          <span className="text-green-500">On all product</span>
        </h1>
        <p className="mt-4 mb-5 text-gray-700 tracking-normal">
          Save more money with coupons & up to 70% off!
        </p>
        <a
          className="text-green-500 bg-cover bg-center px-8 py-2 rounded-full cursor-pointer shadow-lg hover:scale-105 transition duration-200 inline-block"
          style={{ backgroundImage: `url(${BtnImg})` }}
        >
          Shop Now
        </a>
      </div>

      {/* Right Content OR IMG */}

      <div className="flex-1 flex justify-end">
        <img
          src={HeroImg}
          alt="hero img"
          className="max-h-[57vh] md:max-h-[89vh] w-auto object-cover"
        />
      </div>
    </section>
  );
};

export default Hero;
