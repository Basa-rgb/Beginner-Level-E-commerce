import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar/Navbar";
import Footer from "./Footer/Footer";
import Home from "./page/Home";
import Shop from "./page/Shop";
import Blog from "./page/Blog"
import About from "./page/About";
import Contact from "./page/Contact";
import ScrollToTop from './ScrollTop/Scrolltop'

const App = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/blog" element={<Blog />}/>
        <Route path="/about" element={<About />}/>
        <Route path="/contact" element={<Contact/>}/>
      </Routes>
      <Footer />
    </BrowserRouter>
  );
};

export default App;