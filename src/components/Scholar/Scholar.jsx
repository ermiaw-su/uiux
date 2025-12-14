import React from "react";
import "./Scholar.css";

import academic from "./image 80 (1).png";
import nonAcademic from "./image 80.png";
import sgu from "./image 81.png";

const Scholar = () => {
  return (
    <div className="scholarshipParentSC">
      <b className="scholarshipSC">Scholarship</b>

      <div className="frameParentSC">
        {/* Academic */}
        <div className="scholarshipForAcademicAchieParent">
          <img className="image80Icon" alt="" src={academic}/>
          <b className="scholarshipForAcademic">
            Scholarship for Academic Achievement
          </b>
        </div>

        {/* Non-Academic */}
        <div className="scholarshipForNonAcademicAParent">
          <img className="image80Icon" alt="" src={nonAcademic}/>
          <b className="scholarshipForAcademic">
            Scholarship for Non-Academic Achievement
          </b>
        </div>

        {/* SGU Competition */}
        <div className="lit2ParentSC">
          <img className="image81Icon" alt="" src={sgu}/>
          <b className="scholarshipForSgu">
            Scholarship for SGU Competition
          </b>
        </div>
      </div>
    </div>
  );
};

export default Scholar;
