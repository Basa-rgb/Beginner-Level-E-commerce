import React from "react";
import { Star, ShoppingCart } from "lucide-react";

// Product images - Featured
import img1 from "../assets/img/products/f1.jpg";
import img2 from "../assets/img/products/f2.jpg";
import img3 from "../assets/img/products/f3.jpg";
import img4 from "../assets/img/products/f4.jpg";
import img5 from "../assets/img/products/f5.jpg";
import img6 from "../assets/img/products/f6.jpg";
import img7 from "../assets/img/products/f7.jpg";
import img8 from "../assets/img/products/f8.jpg";

const Product = () => {
  // Product data array
  const featured_product = [
    { brand: "Nike", title: "Air Max Running Shirt", price: "$120", img: img1 },
    { brand: "Puma", title: "Classic Polo Shirt", price: "$45", img: img2 },
    { brand: "Reebok", title: "Casual Shirt", price: "$65", img: img3 },
    { brand: "Levi's", title: "Slim Fit Denim Shirt", price: "$95", img: img4 },
    { brand: "Zara", title: "Floral Summer Dress", price: "$55", img: img5 },
    { brand: "H&M", title: "Basic Cotton Crew Neck", price: "$25", img: img6 },
    { brand: "Gucci", title: "Floral Summer Pant", price: "$210", img: img7 },
    { brand: "Lacoste", title: "Classic Pique Polo", price: "$88", img: img8 },
  ];

  return (
    <section className="w-full bg-white py-10">
      {/* Section Header */}
      <div className="flex flex-col justify-center items-center py-6">
        <h1 className="text-blue-500 text-2xl md:text-5xl font-semibold pb-3.5">
          Featured Products
        </h1>
        <p className="text-gray-600 pb-4">Summer Collection New Model Design</p>
      </div>

      {/* Product Grid */}
      <div className="flex flex-wrap items-center justify-center gap-6 ">
        {featured_product.map((item, index) => (
          // Product Card
          <div
            key={index}
            className="w-72 shadow-md rounded-lg overflow-hidden hover:text-blue-500 cursor-pointer"
          >
            {/* Product Image */}
            <img
              src={item.img}
              alt=""
              className="w-full h-72 object-cover border border-gray-200 rounded-2xl p-4"
            />

            {/* Product Info */}
            <div className="px-2">
              <p className="font-semibold text-lg">{item.brand}</p>
              <p>{item.title}</p>

              {/* Star Rating */}
              <div className="flex gap-1 items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={24}
                    className="text-yellow-400 fill-yellow-400"
                  />
                ))}
              </div>

              {/* Price and Add to Cart */}
              <div className="flex justify-between items-center">
                <p className="text-lg font-semibold">{item.price}</p>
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

export default Product;
