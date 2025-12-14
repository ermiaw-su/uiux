import React from "react";
import "./FLST_Find.css";

const FLST_Find = () => {
  return (
    <div className="findAMajorParent">
      <b className="findAMajor">FIND A MAJOR</b>

      <b className="enterTheKeywordFLST">
        Enter the keyword of program you want below.
      </b>

      <div className="sidebarSearchFieldFLST">
        <div className="searchFieldFLST">
          <div className="frameFLST">
            <div className="divFLST">􀊫</div>
            <div className="divFLST">Search</div>
          </div>
          <div className="divFLST">􀊱</div>
        </div>
      </div>

      <div className="linearIndeterminateProgressFLST">
        <div className="trackFLST">
          <div className="track2FLST">
            <div className="trackShapeFLST" />
          </div>
        </div>
      </div>

      <b className="orYouCan">
        Or you can filter the major based on the study program.
      </b>

      <div className="chipGroupsFLST">
        <div className="chip01FLST">
          <div className="stateLayerFLST">
            <div className="labelTextFLST">Information Technology</div>
          </div>
        </div>

        <div className="chip01FLST">
          <div className="stateLayerFLST">
            <div className="labelTextFLST">Industrial Engineering</div>
          </div>
        </div>

        <div className="chip01FLST">
          <div className="stateLayerFLST">
            <div className="labelTextFLST">Mechatronics</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FLST_Find;
