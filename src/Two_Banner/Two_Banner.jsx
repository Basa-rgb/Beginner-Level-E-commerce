import React from "react";
import Banner1 from "../assets/img/banner/b17.jpg";
import Banner2 from "../assets/img/banner/b10.jpg";
import Banner3 from "../assets/img/banner/b7.jpg";
import Banner4 from "../assets/img/banner/b4.jpg";
import Banner5 from "../assets/img/banner/b18.jpg";

const Two_Banner = () => {
  return (
    <section className="w-full mt-20">
      <div className="flex flex-wrap justify-center items-center gap-10 p-4">
        <div className="relative">
          <img src={Banner1} alt="" className="w-full h-[50vh] object-cover" />

          <div className="absolute top-1/3 left-6 text-black">
            <p className="text-xl  md:text-2xl font-semibold">Crazy deals</p>
            <h1 className="text-2xl md:text-3xl font-semibold pb-2">
              buy 1 get 1 free
            </h1>
            <p>The classic dress is on sale at cara</p>
            <a className="inline-block py-2 px-4 bg-blue-500 rounded-md mt-4 hover:bg-blue-700 cursor-pointer font-semibold">
              Learn More..
            </a>
          </div>
        </div>

        <div className="relative">
          <img src={Banner2} alt="" className="w-full h-[50vh] object-cover" />
          <div className="absolute top-1/3 left-6">
            <p className="text-xl  md:text-2xl font-semiboldbold">
              Spring/Summer
            </p>
            <h1 className="text-2xl md:text-3xl font-bold pb-2">
              upcomming Season
            </h1>
            <p>The classic dress is on sale at cara</p>
            <a className="inline-block py-2 px-4 font-semibold bg-blue-500 rounded-md mt-4 hover:bg-blue-700 cursor-pointer">
              Collecton{" "}
            </a>
          </div>
        </div>
      </div>
      <div className="flex  flex-col md:flex-row   justify-center items-center gap-3  w-full p-4">
        <div className="relative">
          <img src={Banner3} alt="" className="w-auto h-[50vh] object-cover" />
          <div className="absolute top-1/3 left-6">
            <h1 className="font-extrabold text-3xl text-white">
              SEASONAL SALE
            </h1>
            <p className="text-lg font-semibold text-emerald-200">
              Winter Collection -50%OFF
            </p>
          </div>
        </div>
        <div className="relative">
          <img src={Banner4} alt="" className="w-auto h-[50vh] object-cover" />
          <div className="absolute top-1/3 left-6">
            <h1 className="font-extrabold text-3xl text-black">
              NEW FOOTWEAR COLLECTION{" "}
            </h1>
            <p className="text-lg font-semibold text-blue-600">
              Spring/Summer 2026
            </p>
          </div>
        </div>
        <div className="relative">
          <img src={Banner5} alt="" className="w-auto h-[50vh] object-cover" />
          <div className="absolute top-1/3 left-6">
                <h1 className="font-extrabold text-3xl text-white">T-SHIRTS</h1>
                <p className="text-lg font-semibold text-orange-300">New Trendy Prinks</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Two_Banner;
