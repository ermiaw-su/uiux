import React from "react";
import "./AI_Career.css";

const AI_Career = () => {
  return (
    <div className="prospectiveCareerParent">
      <b className="prospectiveCareer">Prospective Career</b>

      <div className="frameParentAI">
        {/* LEFT */}
        <div className="AIAnalystEthicalHackerWrapper">
          <div className="AIAnalystEthicalContainer">
            <ol className="AIAnalystEthicalHacker">
              <li>Manufacturing</li>
              <li>Logistic & Supply Chain</li>
            </ol>
          </div>
        </div>

        {/* CENTER */}
        <div className="securityConsultantIncidentRWrapper">
          <div className="securityConsultantIncidentContainer">
            <ol className="securityConsultantIncidentR">
              <li>Services Industries</li>
              <li>Engineering & Business Consultant</li>
            </ol>
          </div>
        </div>

        {/* RIGHT */}
        <div className="securityEngineerThreatIntelWrapper">
          <div className="securityEngineerThreatContainer">
            <ol className="securityEngineerThreatIntel">
              <li>Mining Sector</li>
              <li>Inovation Development</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AI_Career;
