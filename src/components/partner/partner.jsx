import React from "react";
import "./partner.css";

import image40 from "./image 40.png";
import image41 from "./image 41.png";
import image42 from "./image 42.png";
import image43 from "./image 43.png";
import image44 from "./image 44.png";
import image45 from "./image 45.png";
import image46 from "./image 46.png";
import image47 from "./image 47.png";
import image48 from "./image 48.png";
import image49 from "./image 49.png";
import image50 from "./image 50.png";
import image51 from "./image 51.png";
import image52 from "./image 52.png";
import image53 from "./image 53.png";
import image54 from "./image 54.png";
import image55 from "./image 55.png";
import image56 from "./image 56.png";
import image57 from "./image 57.png";
import image58 from "./image 58.png";
import rown43 from "./rown1.png";
import rown53 from "./rown2.png";

const Partner = () => {
  return (
    <div className="lineParentPT">
      <b className="ourPartnership">Our Partnership</b>

      <div className="discoverSwissGerman">
        Discover Swiss German partnerships across corporate, government, and
        education sectors
      </div>

      <div className="frameChildPT"></div>

      <div className="line2PT"></div>

      <b className="corporateAndGovernment">
        Corporate and Government Partners
      </b>

      {/* TOP LOGOS */}
      <img className="image44Icon" src={image44} alt="" />
      <img className="rown43" src={rown43} alt="" />
      <img className="image45Icon" src={image45} alt="" />

      {/* MIDDLE LOGOS */}
      <img className="rown53" src={rown53} alt="" />
      <img className="image47Icon" src={image47} alt="" />
      <img className="image46Icon" src={image46} alt="" />

      {/* LARGE IMAGE */}
      <img className="image48Icon" src={image48} alt="" />

      {/* BOTTOM LOGOS ROW 1 */}
      <img className="image49Icon" src={image49} alt="" />
      <img className="image50Icon" src={image50} alt="" />
      <img className="image56Icon" src={image56} alt="" />
      <img className="image51Icon" src={image51} alt="" />
      <img className="image57Icon" src={image57} alt="" />

      {/* BOTTOM LOGOS ROW 2 */}
      <img className="image43Icon" src={image43} alt="" />
      <img className="image52Icon" src={image52} alt="" />
      <img className="image53Icon" src={image53} alt="" />
      <img className="image54Icon" src={image54} alt="" />
      <img className="image42Icon" src={image42} alt="" />
    </div>
  );
};

export default Partner;
