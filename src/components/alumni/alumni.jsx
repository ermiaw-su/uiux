import React from "react";
import "./alumni.css"; // atau index.css

import lilo from "./lilo.png";
import troy from "./troy.png";
import nopan from "./nopan.png";
import star from "./Icon.svg";

const Alumni = () => {
  return (
    <div className="alumniTestimonyParent">
      <b className="alumniTestimony">ALUMNI TESTIMONY</b>

      <div className="frameParentNI">
        {/* Card 1 */}
        <div className="khayliloAdimasPutraSurosoParent">
          <img className="untitledDesign1" alt="" src={lilo}/>

          <b className="khayliloAdimasPutra">
            Khaylilo Adimas Putra Suroso
          </b>
          <b className="uiDesignerAt">UI Designer at TokoPedia</b>

          <b className="theBestUniversity">
            “The best university in the world”
          </b>

          <div className="buttonNI">
            <div className="contentNI">
              <div className="stateLayerNI">
                <div className="labelNI">More</div>
              </div>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="troyAlexiusParent">
          <img className="untitledDesign11" alt="" src={troy}/>

          <b className="khayliloAdimasPutra">Troy Alexius</b>
          <b className="uiDesignerAt">Cyber Security at Pentagon</b>

          <b className="theBestUniversity">
            “The best university in the world”
          </b>

          <div className="buttonNI">
            <div className="contentNI">
              <div className="stateLayerNI">
                <div className="labelNI">More</div>
              </div>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="aureliusDonovanParent">
          <img className="untitledDesign21" alt="" src={nopan}/>

          <b className="aureliusDonovan">Aurelius Donovan</b>
          <b className="dataScientistAt">Data Scientist at ONIC</b>

          <b className="theBestUniversity">
            “The best university in the world”
          </b>

          <div className="button3NI">
            <div className="contentNI">
              <div className="stateLayerNI">
                <div className="labelNI">More</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Alumni;