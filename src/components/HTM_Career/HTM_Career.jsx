import React from "react";
import "./HTM_Career.css";

const HTM_Career = () => {
  return (
    <div className="prospectiveCareerParent">
      <b className="prospectiveCareer">Prospective Career</b>

      <div className="frameParentHTM">
        {/* LEFT */}
        <div className="HTMAnalystEthicalHackerWrapper">
          <div className="HTMAnalystEthicalContainer">
            <ol className="HTMAnalystEthicalHacker">
              <li>Accommodation Industries</li>
              <li>Food & Beverages Industries</li>
            </ol>
          </div>
        </div>

        {/* CENTER */}
        <div className="securityConsultantIncidentRWrapper">
          <div className="securityConsultantIncidentContainer">
            <ol className="securityConsultantIncidentR">
              <li>Travel & Tourism Business</li>
              <li>Event Marketing</li>
            </ol>
          </div>
        </div>

        {/* RIGHT */}
        <div className="securityEngineerThreatIntelWrapper">
          <div className="securityEngineerThreatContainer">
            <ol className="securityEngineerThreatIntel">
              <li>Future Supervisors</li>
              <li>Future Managers</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HTM_Career;
