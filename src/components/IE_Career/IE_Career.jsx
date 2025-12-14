import React from "react";
import "./IE_Career.css";

const IE_Career = () => {
  return (
    <div className="prospectiveCareerParent">
      <b className="prospectiveCareer">Prospective Career</b>

      <div className="frameParentIE">
        {/* LEFT */}
        <div className="IEAnalystEthicalHackerWrapper">
          <div className="IEAnalystEthicalContainer">
            <ol className="IEAnalystEthicalHacker">
              <li>Eco-Industry Production</li>
            </ol>
          </div>
        </div>

        {/* CENTER */}
        <div className="securityConsultantIncidentRWrapper">
          <div className="securityConsultantIncidentContainer">
            <ol className="securityConsultantIncidentR">
              <li>Services Industries</li>
              <li>Eco-Consulting</li>
            </ol>
          </div>
        </div>

        {/* RIGHT */}
        <div className="securityEngineerThreatIntelWrapper">
          <div className="securityEngineerThreatContainer">
            <ol className="securityEngineerThreatIntel">
              <li>Mining & Energy Sector</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IE_Career;
