import React from "react";
import img1 from "../assets/img/features/f1.png";
import img2 from "../assets/img/features/f2.png";
import img3 from "../assets/img/features/f3.png";
import img4 from "../assets/img/features/f4.png";
import img5 from "../assets/img/features/f5.png";
import img6 from "../assets/img/features/f6.png";

const Features = () => {
  // Array of feature items with title and image
  const features = [
    { title: "Free Shipping", img: img1 },
    { title: "Online Order", img: img2 },
    { title: "Save Money", img: img3 },
    { title: "Promotions", img: img4 },
    { title: "Happy Sell", img: img5 },
    { title: "24/7 Support", img: img6 },
  ];

  return (
    <div className="w-full flex flex-wrap justify-center md:justify-between items-center gap-3 mx-auto px-6 py-10 bg-gray-200">
      
      {/* Feature Items */}
      {features.map((item, index) => (
        <div
          key={index}
          className="w-40 md:w-44 shadow-md lg:shadow-lg flex flex-col items-center justify-center 
                     hover:-translate-y-2 transition-transform duration-300 border border-gray-400 px-4 py-8 rounded-xl cursor-pointer"
        >
          {/* Feature Image */}
          <img src={item.img} alt={item.title} />

          {/* Feature Title */}
          <span className="text-sm font-semibold px-3 py-1 rounded-md">
            {item.title}
          </span>
        </div>
      ))}
    </div>
  );
};

export default Features;