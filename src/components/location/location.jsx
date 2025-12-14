import React from "react";
import "./location.css";

import map from "./image 59.png";

const Location = () => {
  return (
    <div className="ourLocationParent">
      <b className="ourLocation">OUR LOCATION</b>

      <b className="letsFindOur">
        Let's find our beloved University!
      </b>

      <a
        href="https://www.google.com/maps/place/Swiss+German+University"
        target="_blank"
        rel="noopener noreferrer"
      >
        <img className="frameChildLO" src={map} alt="SGU Location Map" />
      </a>
    </div>
  );
};

export default Location;
