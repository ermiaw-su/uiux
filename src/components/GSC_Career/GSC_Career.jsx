import React from "react";
import "./GSC_Career.css";

const GSC_Career = () => {
  return (
    <div className="prospectiveCareerParent">
      <b className="prospectiveCareer">Prospective Career</b>

      <div className="frameParentGSC">
        {/* LEFT */}
        <div className="GSCAnalystEthicalHackerWrapper">
          <div className="GSCAnalystEthicalContainer">
            <ol className="GSCAnalystEthicalHacker">
              <li>Public Relations</li>
            </ol>
          </div>
        </div>

        {/* CENTER */}
        <div className="securityConsultantIncidentRWrapper">
          <div className="securityConsultantIncidentContainer">
            <ol className="securityConsultantIncidentR">
              <li>Journalism</li>
            </ol>
          </div>
        </div>

        {/* RIGHT */}
        <div className="securityEngineerThreatIntelWrapper">
          <div className="securityEngineerThreatContainer">
            <ol className="securityEngineerThreatIntel">
              <li>Communication Specialist</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GSC_Career;
