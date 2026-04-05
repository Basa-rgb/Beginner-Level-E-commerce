import React from 'react'
import  StayhomeBannerImg from "../../assets/img/banner/b1.jpg"
const Banner_Stay_home = () => {
  return (
   <section className="pt-10 w-full">
        <div className=" relative">
          <img
            src={StayhomeBannerImg}
            alt=""
            className="w-full h-[30vh] sm:h-[50vh] object-cover"
          />
          <div className="absolute inset-0 flex flex-col justify-center items-center">
            <h1 className="text-2xl  md:text-6xl font-bold text-white">
              #KnowUs
            </h1>
            <p className=" text-lg md:text-2xl max-w-xl text-center text-white">
              Save more money with coupons & up to 70% off!
            </p>
          </div>
        </div>
      </section>
  );
}

export default Banner_Stay_home



