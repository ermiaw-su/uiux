import React from "react";
import "./FBC_Find.css";

const FBC_Find = () => {
  return (
    <div className="findAMajorParent">
      <b className="findAMajor">FIND A MAJOR</b>

      <b className="enterTheKeywordFBC">
        Enter the keyword of program you want below.
      </b>

      <div className="sidebarSearchFieldFBC">
        <div className="searchFieldFBC">
          <div className="frameFBC">
            <div className="divFBC">􀊫</div>
            <div className="divFBC">Search</div>
          </div>
          <div className="divFBC">􀊱</div>
        </div>
      </div>

      <div className="linearIndeterminateProgressFBC">
        <div className="trackFBC">
          <div className="track2FBC">
            <div className="trackShapeFBC" />
          </div>
        </div>
      </div>

      <b className="orYouCan">
        Or you can filter the major based on the study program.
      </b>

      <div className="chipGroupsFBC">
        <div className="chip01FBC">
          <div className="stateLayerFBC">
            <div className="labelTextFBC">Information Technology</div>
          </div>
        </div>

        <div className="chip01FBC">
          <div className="stateLayerFBC">
            <div className="labelTextFBC">Industrial Engineering</div>
          </div>
        </div>

        <div className="chip01FBC">
          <div className="stateLayerFBC">
            <div className="labelTextFBC">Mechatronics</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FBC_Find;
