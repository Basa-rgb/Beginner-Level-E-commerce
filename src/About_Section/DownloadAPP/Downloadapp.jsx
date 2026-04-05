import React from "react";
import DownloadApp from "../../assets/img/about/1.mp4";

const Downloadapp = () => {
  return (
    <section className="pt-10 w-full">
      {/* Heading */}
      <div className="flex justify-center items-center px-4">
        <h1 className=" text-3xl sm:text-4xl md:text-5xl text-center font-bold">
          Download{" "}
          <a href="https://play.google.com" className="text-blue-400 underline">
            App
          </a>
        </h1>
      </div>

      {/* Video */}
      <div className=" flex justify-center items-center mx-auto sm:px-0 py-5">
        <video
          src={DownloadApp}
          controls
          autoPlay
          loop
          muted
          className="w-full h-auto max-w-4xl rounded-2xl shadow-lg"
        />
      </div>
    </section>
  );
};

export default Downloadapp;
