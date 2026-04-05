import React from "react";
import Knowus from "../About_Section/KnowUs/Knowus";
import Whoweare from "../About_Section/WhoweAre/Whoweare";
import Downloadapp from "../About_Section/DownloadAPP/Downloadapp";
import Features from "../Features/Features";
import Newsletter from "../Newsletter/Newsletter";
const About = () => {
  return (
    <div>
      <Knowus />
      <Whoweare />
      <Downloadapp />
      <Features />
      <Newsletter />
    </div>
  );
};

export default About;
