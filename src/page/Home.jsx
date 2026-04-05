import React from "react";
import Hero from "../Hero/Hero";
import Features from "../Features/Features";
import Product from "../Product/Product";
import Banner from "../Banner/Banner";
import Arrival from "../New_Arrival/Arrival";
import Two_Banner from "../Two_Banner/Two_Banner";
import Newsletter from "../Newsletter/Newsletter";

const Home = () => {
  return (
    <>
      <Hero />
      <Features />
      <Product />
      <Banner />
      <Arrival />
      <Two_Banner />
      <Newsletter />
    </>
  );
};

export default Home;