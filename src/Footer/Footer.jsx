import React from "react";

// Assets
import logo from "../assets/img/logo.png";
import AppStore from "../assets/img/pay/app.jpg";
import Playstore from "../assets/img/pay/play.jpg";
import Payment_method from "../assets/img/pay/pay.png";

// Icons
import {
  FaFacebook,
  FaPinterest,
  FaTwitter,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer>
      {/* Main Grid Container */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 p-2 md:p-4 lg:p-6">

        {/* ===================== */}
        {/* Column 1 - Contact */}
        {/* ===================== */}
        <div className="space-y-3">
          
          {/* Logo */}
          <h1>
            <img
              src={logo}
              alt=""
              className="w-28 object-cover overflow-hidden"
            />
          </h1>

          {/* Contact Info */}
          <ul>
            <li className="font-semibold text-lg">Contact</li>
            <li>Address: Kathmandu , Nayabazar</li>
            <li>Phone: +977 9749328435 +977 9804115152</li>
            <li>Hours:10:00-18:00 Mon-Sat</li>
          </ul>

          {/* Social Media */}
          <ul>
            <h2 className="font-semibold text-lg">Follow Us</h2>

            <ul className="flex justify-start items-center gap-1">
              <li className="cursor-pointer hover:scale-105 transition">
                <FaFacebook size={22} />
              </li>
              <li className="cursor-pointer hover:scale-105 transition">
                <FaTwitter size={22} />
              </li>
              <li className="cursor-pointer hover:scale-105 transition">
                <FaInstagram size={22} />
              </li>
              <li className="cursor-pointer hover:scale-105 transition">
                <FaPinterest size={22} />
              </li>
              <li className="cursor-pointer hover:scale-105 transition">
                <FaYoutube size={22} />
              </li>
            </ul>
          </ul>
        </div>

        {/* ===================== */}
        {/* Column 2 - About */}
        {/* ===================== */}
        <div className="space-y-3 py-4">
          <h1 className="font-semibold text-lg">About</h1>

          <ul>
            <li>About Us</li>
            <li>Delivery Information</li>
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
            <li>Contact Us</li>
          </ul>
        </div>

        {/* ===================== */}
        {/* Column 3 - Account */}
        {/* ===================== */}
        <div className="space-y-3">
          <h1 className="text-lg font-semibold">My Account</h1>

          <ul>
            <li>Sign In</li>
            <li>View Cart</li>
            <li>My Wishlist</li>
            <li>Track My Order</li>
            <li>Help</li>
          </ul>
        </div>

        {/* ===================== */}
        {/* Column 4 - App Install */}
        {/* ===================== */}
        <div className="space-y-3">
          <h1 className="text-lg font-semibold">Install App</h1>

          {/* App Download Text */}
          <p className="text-sm text-gray-500">
            From App Store or Google Play
          </p>

          {/* App Store Buttons */}
          <div className="flex flex-row  gap-3">
          <a href="https://apps.apple.com/">
            <img
              src={AppStore}
              alt="App Store"
              className=" w-30 h-auto md:w-40 border rounded-md cursor-pointer hover:scale-105 transition"
            />
            </a>

            <a href="https://play.google.com">
            <img
              src={Playstore}
              alt="Google Play"
              className=" w-30 h-auto md:w-40 border rounded-md cursor-pointer hover:scale-105 transition"
            />
            </a>
          </div>

          {/* Payment Methods */}
          <div>
            <p>Secured Payment Gateways</p>
            <img
              src={Payment_method}
              alt="img"
              className="w-44 object-cover cursor-pointer hover:scale-105 transition"
            />
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;