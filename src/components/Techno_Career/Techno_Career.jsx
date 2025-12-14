import React from "react";
import "./Techno_Career.css";

const Techno_Career = () => {
  return (
    <div className="prospectiveCareerParent">
      <b className="prospectiveCareer">Prospective Career</b>

      <div className="frameParentTechno">
        {/* LEFT */}
        <div className="TechnoAnalystEthicalHackerWrapper">
          <div className="TechnoAnalystEthicalContainer">
            <ol className="TechnoAnalystEthicalHacker">
              <li>Mobile Application Developer</li>
            </ol>
          </div>
        </div>

        {/* CENTER */}
        <div className="securityConsultantIncidentRWrapper">
          <div className="securityConsultantIncidentContainer">
            <ol className="securityConsultantIncidentR">
              <li>Network Admin</li>
              <li>System Analyst</li>
              <li>Big Data Analyst</li>
            </ol>
          </div>
        </div>

        {/* RIGHT */}
        <div className="securityEngineerThreatIntelWrapper">
          <div className="securityEngineerThreatContainer">
            <ol className="securityEngineerThreatIntel">
              <li>Enterprise Web</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Techno_Career;
