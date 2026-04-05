import React from "react";
import { Star, ShoppingCart } from "lucide-react";

// Product images

import img9 from "../assets/img/products/n1.jpg";
import img10 from "../assets/img/products/n2.jpg";
import img11 from "../assets/img/products/n3.jpg";
import img12 from "../assets/img/products/n4.jpg";
import img13 from "../assets/img/products/n5.jpg";
import img14 from "../assets/img/products/n6.jpg";
import img15 from "../assets/img/products/n7.jpg";
import img16 from "../assets/img/products/n8.jpg";

const Arrival = () => {
  // ===============================
  // Product Data (New Arrivals List)
  // ===============================
  const New_Arrivals = [
    {
      brand: "Fila",
      title: "Sport Training Shorts",
      price: "$75",
      img: img9,
    },
    {
      brand: "Champion",
      title: "Retro Windbreaker Shirt",
      price: "$58",
      img: img10,
    },
    {
      brand: "New Balance",
      title: "Fleece Pullover Sweatshirt",
      price: "$110",
      img: img11,
    },
    {
      brand: "Lacoste",
      title: "Fresh Foam Half-Shirt",
      price: "$88",
      img: img12,
    },
    {
      brand: "Tommy Hilfiger",
      title: "Modern Fit Chino Pants",
      price: "$62",
      img: img13,
    },
    {
      brand: "Calvin Klein",
      title: "Striped Long Sleeve Tee",
      price: "$80",
      img: img14,
    },
    { brand: "Vans", title: "Chuck Taylor All Star", price: "$70", img: img15 },
    {
      brand: "Converse",
      title: "Old Skool Canvas Shirt",
      price: "$65",
      img: img16,
    },
  ];

  return (
    <section className="w-full bg-white py-10">
      {/* ===============================
          Section Header
      =============================== */}
      <div className="flex flex-col justify-center items-center py-6">
        <h1 className="text-blue-500 text-2xl md:text-5xl font-semibold pb-3.5">
          New Arrivals
        </h1>
        <p className="text-gray-600 pb-4">Summer Collection New Model Design</p>
      </div>

      {/* ===============================
          Product Cards Container
      =============================== */}
      <div className="flex flex-wrap items-center justify-center gap-6">
        {/* Loop through products */}
        {New_Arrivals.map((item, index) => (
          <div
            key={index}
            className="w-72 shadow-md rounded-lg overflow-hidden hover:text-blue-500 cursor-pointer"
          >
            {/* Product Image */}
            <img
              src={item.img}
              alt={item.title}
              className="w-full h-72 object-cover border border-gray-200 rounded-2xl p-4"
            />

            {/* Product Info */}
            <div className="px-2">
              {/* Brand Name */}
              <p className="font-semibold text-lg">{item.brand}</p>

              {/* Product Title */}
              <p>{item.title}</p>

              {/* Rating Stars */}
              <div className="flex gap-1 items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={24}
                    className="text-yellow-400 fill-yellow-400"
                  />
                ))}
              </div>

              {/* Price + Cart Button */}
              <div className="flex justify-between items-center">
                {/* Price */}
                <p className="text-lg font-semibold">{item.price}</p>

                {/* Add to Cart Button */}
                <a className="bg-green-200 py-2 px-2 rounded-full cursor-pointer hover:-translate-y-1 transition-transform duration-300">
                  <ShoppingCart size={16} />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Arrival;
