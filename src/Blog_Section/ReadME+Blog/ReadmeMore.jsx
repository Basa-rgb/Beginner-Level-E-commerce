import React from "react";
import ReadMeMoreImg from "../../assets/img/banner/b19.jpg";
import FirstImg from "../../assets/img/blog/b1.jpg";
import SecondImg from "../../assets/img/blog/b2.jpg";
import ThirdImg from "../../assets/img/blog/b3.jpg";
import FouthImg from "../../assets/img/blog/b4.jpg";
import FifthImg from "../../assets/img/blog/b5.jpg";
import SixthImg from "../../assets/img/blog/b6.jpg";

const ReadmeMore = () => {

  // 🔹 Blog Data 
  const blogs = [
    {
      date: "13/01",
      img: FirstImg,
      title: "Read More About Our Products",
    },
    {
      date: "13/02",
      img: SecondImg,
      title: "Explore Our Latest Insights",
    },
    {
      date: "13/03",
      img: ThirdImg,
      title: "Stories Behind the Style",
    },
    {
      date: "13/04",
      img: FouthImg,
      title: "Trendy Looks & Inspirations",
    },
    {
      date: "13/05",
      img: FifthImg,
      title: "Fashion That Speaks",
    },
    {
      date: "13/06",
      img: SixthImg,
      title: "Behind the Brand Story",
    },
  ];

  return (
    <section className="w-full">

      {/* 🔹 Banner Section */}
      <div className="relative">
        <img
          src={ReadMeMoreImg}
          alt=""
          className="w-full h-[40vh] md:h-[50vh] object-cover"
        />

        {/* 🔹 Overlay Text */}
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center">
          <h1 className="text-3xl md:text-5xl text-white font-semibold">
            #readmore
          </h1>
          <p className="text-white text-sm md:text-base">
            Read all case studies of our product
          </p>
        </div>
      </div>

      {/* 🔹 Blog Section */}
      <div className="max-w-6xl mx-auto px-4 py-10">

       
        {blogs.map((blog, index) => (
          <div key={index} className="py-10">

            {/* 🔹 Date */}
            <h1 className="text-5xl text-gray-400 font-bold mb-6">
              {blog.date}
            </h1>

            <div className="flex flex-col md:flex-row items-center gap-8">

              {/* 🔹 Blog Image */}
              <div className="w-full md:w-1/2">
                <img
                  src={blog.img}
                  alt=""
                  className="w-full h-[300px] md:h-[400px] object-cover rounded-lg"
                />
              </div>

              {/* 🔹 Blog Content */}
              <div className="w-full md:w-1/2">

                {/* 🔹 Blog Title */}
                <h2 className="text-2xl font-semibold mb-3">
                  {blog.title}
                </h2>

                {/* 🔹 Description */}
                <p className="text-gray-600 mb-4">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Saepe laboriosam iste ipsum dolor sit amet consectetur
                  adipisicing elit. Saepe laboriosam iste optio...
                </p>

                {/* 🔹 Button */}
                <button className="text-black font-semibold border-b-2 border-black hover:text-gray-600 cursor-pointer">
                  CONTINUE READING →
                </button>

              </div>
            </div>

          </div>
        ))}

      </div>
    </section>
  );
};

export default ReadmeMore;