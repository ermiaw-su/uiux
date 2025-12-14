import React from "react";
import "./Apartment.css";

import logo1 from "./2025-11-06-Indodax Goes to Campus 2025 (2) 1.png";
import logo2 from "./LIT 2.png";

import image1 from "./image 77 (2).png";
import image2 from "./image 77 (3).png";
import image3 from "./image 82 (1).png";
import image4 from "./image 83 (1).png";
import image5 from "./image 84 (1).png";
import image6 from "./image 87 (1).png";

const Apartment = () => {
  return (
    <div className="apartmentParentAPT">
      <b className="apartmentTitleAPT">Apartment</b>

      <div className="frameParentAPT">

        {/* CARD 1 */}
        <div className="cardAPT">
          <img className="cardImageAPT" src={image2} alt="" />
          <img className="logo1APT" src={logo1} alt="" />
          <img className="logo2APT" src={logo2} alt="" />

          <i className="addressAPT">Jl. Jalur Sutera Barat</i>
          <i className="minutesAPT">3 Minutes</i>

          <div className="cardTitleWrapperAPT">
            <i className="cardTitleAPT">Pacific Garden Alam Sutera</i>
          </div>

          <a
            href="https://www.google.com/maps/search/Pacific+Garden+Alam+Sutera"
            target="_blank"
            rel="noopener noreferrer"
            className="contentAPT"
          >
            <div className="stateLayerAPT">
              <div className="labelAPT">View More</div>
            </div>
          </a>
        </div>

        {/* CARD 2 */}
        <div className="cardAPT">
          <img className="cardImageAPT" src={image4} alt="" />
          <img className="logo1APT" src={logo1} alt="" />
          <img className="logo2APT" src={logo2} alt="" />

          <i className="addressAPT">Jl. Lingkar Barat</i>
          <i className="minutesAPT">15 Minutes</i>

          <div className="cardTitleWrapperAPT">
            <i className="cardTitleAPT">Paddington Heights</i>
          </div>

          <a
            href="https://www.google.com/maps/search/Paddington+Heights+Alam+Sutera"
            target="_blank"
            rel="noopener noreferrer"
            className="contentAPT"
          >
            <div className="stateLayerAPT">
              <div className="labelAPT">View More</div>
            </div>
          </a>
        </div>

        {/* CARD 3 */}
        <div className="cardAPT">
          <img className="cardImageAPT" src={image1} alt="" />
          <img className="logo1APT" src={logo1} alt="" />
          <img className="logo2APT" src={logo2} alt="" />

          <i className="addressAPT">
            Jl. Jalur Sutera Boulevard No.43
          </i>
          <i className="minutesAPT">10 Minutes</i>

          <div className="cardTitleWrapperAPT">
            <i className="cardTitleAPT">Sky House Alam Sutera</i>
          </div>

          <a
            href="https://www.google.com/maps/search/Sky+House+Alam+Sutera"
            target="_blank"
            rel="noopener noreferrer"
            className="contentAPT"
          >
            <div className="stateLayerAPT">
              <div className="labelAPT">View More</div>
            </div>
          </a>
        </div>

        {/* CARD 4 */}
        <div className="cardAPT">
          <img className="cardImageAPT" src={image3} alt="" />
          <img className="logo1APT" src={logo1} alt="" />
          <img className="logo2APT" src={logo2} alt="" />

          <i className="addressAPT">Jl. Lingkar Barat</i>
          <i className="minutesAPT">15 Minutes</i>

          <div className="cardTitleWrapperAPT">
            <i className="cardTitleAPT">Silkwood Residence</i>
          </div>

          <a
            href="https://www.google.com/maps/search/Silkwood+Residence+Alam+Sutera"
            target="_blank"
            rel="noopener noreferrer"
            className="contentAPT"
          >
            <div className="stateLayerAPT">
              <div className="labelAPT">View More</div>
            </div>
          </a>
        </div>

        {/* CARD 5 */}
        <div className="cardAPT">
          <img className="cardImageAPT" src={image5} alt="" />
          <img className="logo1APT" src={logo1} alt="" />
          <img className="logo2APT" src={logo2} alt="" />

          <i className="addressAPT">Jl. Alam Sutera Boulevard</i>
          <i className="minutesAPT">15 Minutes</i>

          <div className="cardTitleWrapperAPT">
            <i className="cardTitleAPT">Yukata Suites</i>
          </div>

          <a
            href="https://www.google.com/maps/search/Yukata+Suites+Alam+Sutera"
            target="_blank"
            rel="noopener noreferrer"
            className="contentAPT"
          >
            <div className="stateLayerAPT">
              <div className="labelAPT">View More</div>
            </div>
          </a>
        </div>

        {/* CARD 6 */}
        <div className="cardAPT">
          <img className="cardImageAPT" src={image6} alt="" />
          <img className="logo1APT" src={logo1} alt="" />
          <img className="logo2APT" src={logo2} alt="" />

          <i className="addressAPT">Jl. Alam Sutera Boulevard</i>
          <i className="minutesAPT">15 Minutes</i>

          <div className="cardTitleWrapperAPT">
            <i className="cardTitleAPT">Lloyd Alam Sutera</i>
          </div>

          <a
            href="https://www.google.com/maps/search/Lloyd+Alam+Sutera"
            target="_blank"
            rel="noopener noreferrer"
            className="contentAPT"
          >
            <div className="stateLayerAPT">
              <div className="labelAPT">View More</div>
            </div>
          </a>
        </div>

      </div>
    </div>
  );
};

export default Apartment;
