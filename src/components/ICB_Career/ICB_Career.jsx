import React from "react";
import "./ICB_Career.css";

const ICB_Career = () => {
  return (
    <div className="prospectiveCareerParent">
      <b className="prospectiveCareer">Prospective Career</b>

      <div className="frameParentICB">
        {/* LEFT */}
        <div className="ICBAnalystEthicalHackerWrapper">
          <div className="ICBAnalystEthicalContainer">
            <ol className="ICBAnalystEthicalHacker">
              <li>Chef Owner</li>
              <li>Professional Chef</li>
            </ol>
          </div>
        </div>

        {/* CENTER */}
        <div className="securityConsultantIncidentRWrapper">
          <div className="securityConsultantIncidentContainer">
            <ol className="securityConsultantIncidentR">
              <li>Culinary Consultant</li>
              <li>Food Stylist</li>
            </ol>
          </div>
        </div>

        {/* RIGHT */}
        <div className="securityEngineerThreatIntelWrapper">
          <div className="securityEngineerThreatContainer">
            <ol className="securityEngineerThreatIntel">
              <li>Catering Service Owner</li>
              <li>Cruise Staff</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ICB_Career;
