import React from "react";
import "./PH_Career.css";

const PH_Career = () => {
  return (
    <div className="prospectiveCareerParent">
      <b className="prospectiveCareer">Prospective Career</b>

      <div className="frameParentPH">
        {/* LEFT */}
        <div className="PHAnalystEthicalHackerWrapper">
          <div className="PHAnalystEthicalContainer">
            <ol className="PHAnalystEthicalHacker">
              <li>Pharmaceutical Industry Professional</li>
            </ol>
          </div>
        </div>

        {/* CENTER */}
        <div className="securityConsultantIncidentRWrapper">
          <div className="securityConsultantIncidentContainer">
            <ol className="securityConsultantIncidentR">
              <li>Chemical Industry Professional</li>
              <li>Herbal Product Industry Professional</li>
            </ol>
          </div>
        </div>

        {/* RIGHT */}
        <div className="securityEngineerThreatIntelWrapper">
          <div className="securityEngineerThreatContainer">
            <ol className="securityEngineerThreatIntel">
              <li>Cosmetics Industry Professional</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PH_Career;
