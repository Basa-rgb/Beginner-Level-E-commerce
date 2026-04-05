import React from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import BannerImg from "../../assets/img/about/banner.png";
const LetsTalk = () => {
  return (
    <section>
      <div className="relative ">
        <div>
          <img
            src={BannerImg}
            alt=""
            className="w-full  md:w-full h-[50vh] object-cover"
          />
          <div className="absolute inset-0 flex  flex-col justify-center items-center">
            <h1 className="text-2xl md:text-5xl text-white font-bold pb-2">
              #lets_talks
            </h1>
            <p className="text-white font-semibold md:text-2xl text-sm">
              <span>LEAVE A MESSAGE,</span> we love to hear from you!
            </p>
          </div>
        </div>
      </div>
      <div className="p-8 flex flex-col md:flex-row justify-between items-start gap-8">
        <div className="flex-1">
          <p className="text-sm font-serif pb-3">GET IN TOUCH</p>
          <h1 className="text-3xl font-semibold ">
            Visit one of our agency locaions <br /> or contact us today
          </h1>
          <p className="text-xl font-medium pt-3">Head Office</p>

          <div className="flex flex-col flex-1 pt-3">
            <div className=" flex  items-center gap-2">
              <MapPin className="text-blue-500 shrink-0" size={20} />
              <span>Kathmandu 16,Nepaltar</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="text-blue-500 shrink-0" size={20} />
              <a href="tel:+9779749328435">+977 9749328435</a>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="text-blue-500 shrink-0" size={20} />

              <a href="mailto:basantan109@gmail.com">basantan109@gmail.com</a>
        

            </div>
            <div className="flex items-center gap-2">
              <Clock className="text-blue-500 shrink-0" size={20} />
              <span> Monday – Saturday: 9:00 AM – 4:00 PM</span>
            </div>
          </div>
        </div>
        <div className=" flex-1 ">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12189.472583944218!2d85.28796523897654!3d27.749128547257502!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb18cb7575b901%3A0x5b3e2d3aaa25835b!2sNepaltar%2C%20Tarakeshwar%2044600!5e0!3m2!1sen!2snp!4v1775179009976!5m2!1sen!2snp"
            width="100%"
            height="350"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
};

export default LetsTalk;
