import React from "react";
import { Link } from "react-router-dom";
import "./FLST_List.css";

const FLST_List = () => {
  return (
    <div className="listParentFLST">

      <div className="listFLST">

        {/* Food Technology */}
        <Link to="/FT" className="listLinkFLST">
          <div className="listItem1FLST">
            <div className="stateLayerOverlayFLST" />
            <div className="stateLayerFLST">
              <div className="leadingElementFLST">
                <div className="buildingBlocksmonogramFLST">
                  <div className="initialFLST">FT</div>
                </div>
              </div>
              <div className="contentFLST">
                <div className="headlineFLST">Food Technology</div>
              </div>
            </div>
          </div>
        </Link>

        {/* Pharmaceutical Chemical Engineering */}
        <Link to="/PH" className="listLinkFLST">
          <div className="listItem1FLST">
            <div className="stateLayerOverlayFLST" />
            <div className="stateLayerFLST">
              <div className="leadingElementFLST">
                <div className="buildingBlocksmonogramFLST">
                  <div className="initialFLST">PCE</div>
                </div>
              </div>
              <div className="contentFLST">
                <div className="headlineFLST">
                  Pharmaceutical Chemical Engineering
                </div>
              </div>
            </div>
          </div>
        </Link>

        {/* Biomedical Engineering */}
        <Link to="/FT" className="listLinkFLST">
          <div className="listItem1FLST">
            <div className="stateLayerOverlayFLST" />
            <div className="stateLayerFLST">
              <div className="leadingElementFLST">
                <div className="buildingBlocksmonogramFLST">
                  <div className="initialFLST">BE</div>
                </div>
              </div>
              <div className="contentFLST">
                <div className="headlineFLST">Biomedical Engineering</div>
              </div>
              <div className="trailingElementFLST" />
            </div>
          </div>
        </Link>

      </div>

      <div className="list2FLST">

        {/* Sustainable Energy and Environment */}
        <Link to="/PH" className="listLinkFLST">
          <div className="listItem1FLST">
            <div className="stateLayerOverlayFLST" />
            <div className="stateLayerFLST">
              <div className="leadingElementFLST">
                <div className="buildingBlocksmonogramFLST">
                  <div className="initialFLST">SEE</div>
                </div>
              </div>
              <div className="contentFLST">
                <div className="headlineFLST">
                  Sustainable Energy and Environment
                </div>
              </div>
            </div>
          </div>
        </Link>

      </div>

      {/* Medical Biotechnology */}
      <Link to="/FT" className="listLinkFLST">
        <div className="stateLayer6FLST">
          <div className="leadingElement5FLST">
            <div className="buildingBlocksmonogramFLST">
              <div className="initialFLST">MB</div>
            </div>
          </div>

          <div className="content5FLST">
            <div className="overlineFLST">Overline</div>
            <div className="headline5FLST">Medical Biotechnology</div>
            <div className="supportingTextFLST">
              Supporting line text lorem ipsum dolor sit amet, consectetur.
            </div>
          </div>

          <div className="trailingElement2FLST">
            <div className="trailingSupportingTextFLST">100+</div>
            <div className="checkboxesFLST" />
          </div>
        </div>
      </Link>

    </div>
  );
};

export default FLST_List;
