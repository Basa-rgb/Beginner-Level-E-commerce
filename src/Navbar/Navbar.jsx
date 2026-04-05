import React, { useState, useEffect } from "react";
import { X, Menu, ShoppingBag } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/img/logo.png";

const Navbar = () => {
  // Navigation items array
  const navItems = [
    { label: "Home", to: "/" },
    { label: "Shop", to: "/shop" },
    { label: "Blog", to: "/blog" },
    { label: "About", to: "/about" },
    { label: "Contact", to: "/contact" },
    // { to: "/cart", icon: ShoppingBag }, // Cart icon item
  ];

   
  // State to track active navigation item
  const [activeItem, setActiveItem] = useState("Home");

  // State to track mobile menu open/close
  const [isOpen, setIsOpen] = useState(false);

  const location = useLocation(); 


  useEffect(() => {
  const match = navItems.find(item => item.to === location.pathname);

  
  if (match) setActiveItem(match.label); 
  }, [location.pathname]); 
  
  // Effect to close mobile menu when window is resized to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Effect to update active nav item based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "shop", "blog", "about", "contact"];
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveItem(id.charAt(0).toUpperCase() + id.slice(1));
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full z-50">
      <nav className="w-full py-3 px-4 bg-[#D9DCE3] backdrop-blur-md shadow-2xl">
        <div className="max-w-7xl mx-auto flex justify-between items-center">

          {/* Logo */}
          <div>
            <img src={logo} alt="logo" className="h-10 w-auto object-contain" />
          </div>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-6">
            {navItems.map((item, index) => (
              <li key={index}>
                <Link to={item.to}
                  onClick={() => setActiveItem(item.label)}
                  className="relative pb-1 font-medium flex items-center gap-1 hover:text-green-400 transition-colors duration-300"
                >
                  {item.icon ? "Cart" : item.label}
                  {item.icon && <ShoppingBag size={22} color="#000" />}
                  <span
                    className={`absolute bottom-0 left-0 h-0.75 bg-green-600 transition-all duration-300 ${
                      activeItem === item.label ? "w-1/2" : "w-0"
                    }`}
                  />
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile Menu Toggle (Hamburger / Close icon) */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <>
            {/* Overlay behind mobile menu */}
            <div
              className="fixed h-screen w-full md:hidden"
              onClick={() => setIsOpen(false)}
            />

            {/* Mobile menu panel */}
            <div className="fixed top-0 right-0 h-screen w-42 bg-gray-300 backdrop-blur-md shadow-2xl p-4 transform transition-transform duration-300 ease-in-out">
              
              {/* Close button */}
              <div className="flex justify-end mb-6">
                <button onClick={() => setIsOpen(false)}>
                  <X size={24} />
                </button>
              </div>

              {/* Mobile nav items */}
              <ul className="flex flex-col gap-6">
                {navItems.map((item, index) => (
                  <li key={index}>
                    <Link to={item.to}
                      onClick={() => {
                        setActiveItem(item.label);
                        setIsOpen(false);
                      }}
                      className="pb-1 font-medium flex items-center gap-1 hover:text-green-400 transition-colors duration-300"
                    >
                      {item.icon ? "Cart" : item.label}
                      {item.icon && <ShoppingBag size={22} color="#000" />}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}
      </nav>
    </div>
  );
};

export default Navbar;