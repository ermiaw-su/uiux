import React from "react";
import "./Transportation.css";

import money from "./LIT 2.png";
import gojek from "./image 77 (7).png";
import gocar from "./image 77 (2).png";
import beam from "./image 77 (3).png";
import car from "./image 77 (4).png";
import bike from "./image 77 (6).png";
import transjakarta from "./image 77 (5).png";

const Transportation = () => {
  return (
    <div className="transportationParent">
      <b className="transportation">Transportation</b>

      <div className="frameParentTP">
        {/* GoJek / Grab */}
        <div className="image77Parent">
          <img className="image77Icon" alt="" src={gojek}/>
          <img className="lit2IconTP" alt="" src={money}/>
          <i className="rp15k">Rp. 15k - 30k</i>

          <div className="gojekGrabWrapper">
            <i className="gojekGrab">GoJek / Grab</i>
          </div>

          <div className="contentTP">
            <div className="stateLayerTP">
              <div className="labelTP">View More</div>
            </div>
          </div>
        </div>

        {/* Transjakarta */}
        <div className="image77Group">
          <img className="image77Icon" alt="" src={transjakarta}/>
          <img className="lit2IconTP" alt="" src={money}/>
          <i className="rp15k">Rp. 3,500</i>

          <div className="gojekGrabWrapper">
            <i className="gojekGrab">Transjakarta Bus</i>
          </div>

          <div className="contentTP">
            <div className="stateLayerTP">
              <div className="labelTP">View More</div>
            </div>
          </div>
        </div>

        {/* Motorbike */}
        <div className="image77Container">
          <img className="image77Icon" alt="" src={bike}/>
          <img className="lit2IconTP" alt="" src={money}/>
          <i className="rp15k">Rp. 200k - 400k / Month</i>

          <div className="gojekGrabWrapper">
            <i className="gojekGrab">Motorbike</i>
          </div>

          <div className="contentTP">
            <div className="stateLayerTP">
              <div className="labelTP">View More</div>
            </div>
          </div>
        </div>

        {/* Car */}
        <div className="frameDivTP">
          <img className="image77Icon" alt="" src={car}/>
          <img className="lit2IconTP" alt="" src={money}/>
          <i className="rp15k">Rp. 300k - 500k / Month</i>

          <div className="gojekGrabWrapper">
            <i className="gojekGrab">Car</i>
          </div>

          <div className="contentTP">
            <div className="stateLayerTP">
              <div className="labelTP">View More</div>
            </div>
          </div>
        </div>

        {/* BEAM Bikes */}
        <div className="image77Parent2">
          <img className="image77Icon" alt="" src={beam}/>
          <img className="lit2IconTP" alt="" src={money}/>
          <i className="rp90k">Rp. 90k / Month</i>

          <div className="gojekGrabWrapper">
            <i className="gojekGrab">BEAM Bikes</i>
          </div>

          <div className="contentTP">
            <div className="stateLayerTP">
              <div className="labelTP">View More</div>
            </div>
          </div>
        </div>

        {/* GoCar / GrabCar */}
        <div className="image77Parent3">
          <img className="image77Icon" alt="" src={gocar}/>
          <img className="lit2IconTP" alt="" src={money}/>
          <i className="rp15k">Rp. 30k - 40k</i>

          <div className="gojekGrabWrapper">
            <i className="gojekGrab">GoCar / GrabCar</i>
          </div>

          <div className="contentTP">
            <div className="stateLayerTP">
              <div className="labelTP">View More</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Transportation;
