import React from "react";
import "./BM_Career.css";

const BM_Career = () => {
  return (
    <div className="prospectiveCareerParent">
      <b className="prospectiveCareer">Prospective Career</b>

      <div className="frameParentBM">
        {/* LEFT */}
        <div className="BMAnalystEthicalHackerWrapper">
          <div className="BMAnalystEthicalContainer">
            <ol className="BMAnalystEthicalHacker">
              <li>Entrepeneur</li>
              <li>Manager in Companies</li>
            </ol>
          </div>
        </div>

        {/* CENTER */}
        <div className="securityConsultantIncidentRWrapper">
          <div className="securityConsultantIncidentContainer">
            <ol className="securityConsultantIncidentR">
              <li>Service Sector</li>
              <li>Brand Manager</li>
              <li>Manufacturing Sector</li>
            </ol>
          </div>
        </div>

        {/* RIGHT */}
        <div className="securityEngineerThreatIntelWrapper">
          <div className="securityEngineerThreatContainer">
            <ol className="securityEngineerThreatIntel">
              <li>Customer Relationship Manager</li>
              <li>Public Relation Manager</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BM_Career;
