import React from "react";
import "./Cyber_Career.css";

const Cyber_Career = () => {
  return (
    <div className="prospectiveCareerParent">
      <b className="prospectiveCareer">Prospective Career</b>

      <div className="frameParentCyber">
        {/* LEFT */}
        <div className="cyberAnalystEthicalHackerWrapper">
          <div className="cyberAnalystEthicalContainer">
            <ol className="cyberAnalystEthicalHacker">
              <li>Cyber Analyst</li>
              <li>Ethical Hacker</li>
            </ol>
          </div>
        </div>

        {/* CENTER */}
        <div className="securityConsultantIncidentRWrapper">
          <div className="securityConsultantIncidentContainer">
            <ol className="securityConsultantIncidentR">
              <li>Security Consultant</li>
              <li>Incident Responder</li>
              <li>Security Architect</li>
            </ol>
          </div>
        </div>

        {/* RIGHT */}
        <div className="securityEngineerThreatIntelWrapper">
          <div className="securityEngineerThreatContainer">
            <ol className="securityEngineerThreatIntel">
              <li>Security Engineer</li>
              <li>Threat Intelligence Analyst</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cyber_Career;
