import React from "react";
import "./FT_Career.css";

const FT_Career = () => {
  return (
    <div className="prospectiveCareerParent">
      <b className="prospectiveCareer">Prospective Career</b>

      <div className="frameParentFT">
        {/* LEFT */}
        <div className="FTAnalystEthicalHackerWrapper">
          <div className="FTAnalystEthicalContainer">
            <ol className="FTAnalystEthicalHacker">
              <li>Food Product Companies</li>
              <li>Ingredient Industries</li>
            </ol>
          </div>
        </div>

        {/* CENTER */}
        <div className="securityConsultantIncidentRWrapper">
          <div className="securityConsultantIncidentContainer">
            <ol className="securityConsultantIncidentR">
              <li>Food Analyst</li>
              <li>Food Entrepreneur</li>
            </ol>
          </div>
        </div>

        {/* RIGHT */}
        <div className="securityEngineerThreatIntelWrapper">
          <div className="securityEngineerThreatContainer">
            <ol className="securityEngineerThreatIntel">
              <li>Food Consultant</li>
              <li>Researcher</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FT_Career;
