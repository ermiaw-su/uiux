import React from "react";
import { Link } from "react-router-dom";
import "./FEIT_List.css";

const FEIT_List = () => {
  return (
    <div className="listParentFEIT">

      {/* ===== COLUMN 1 ===== */}
      <div className="listFEIT">

        <Link to="/MT" className="listLinkFEIT">
          <div className="listItem1FEIT">
            <div className="stateLayerOverlayFEIT" />
            <div className="stateLayerFEIT">
              <div className="leadingElementFEIT">
                <div className="buildingBlocksmonogramFEIT">
                  <div className="initialFEIT">MT</div>
                </div>
              </div>
              <div className="contentFEIT">
                <div className="headlineFEIT">Mechatronics</div>
              </div>
            </div>
          </div>
        </Link>

        <Link to="/HEV" className="listLinkFEIT">
          <div className="listItem1FEIT">
            <div className="stateLayerOverlayFEIT" />
            <div className="stateLayerFEIT">
              <div className="leadingElementFEIT">
                <div className="buildingBlocksmonogramFEIT">
                  <div className="initialFEIT">HEV</div>
                </div>
              </div>
              <div className="contentFEIT">
                <div className="headlineFEIT">
                  Hybrid Electrical Vehicle
                </div>
              </div>
            </div>
          </div>
        </Link>

        <Link to="/Techno" className="listLinkFEIT">
          <div className="listItem1FEIT">
            <div className="stateLayerOverlayFEIT" />
            <div className="stateLayerFEIT">
              <div className="leadingElementFEIT">
                <div className="buildingBlocksmonogramFEIT">
                  <div className="initialFEIT">IT</div>
                </div>
              </div>
              <div className="contentFEIT">
                <div className="headlineFEIT">Technopreneurship</div>
              </div>
              <div className="trailingElementFEIT" />
            </div>
          </div>
        </Link>

        <Link to="/AI" className="listLinkFEIT">
          <div className="listItem1FEIT">
            <div className="stateLayerOverlayFEIT" />
            <div className="stateLayerFEIT">
              <div className="leadingElementFEIT">
                <div className="buildingBlocksmonogramFEIT">
                  <div className="initialFEIT">IT</div>
                </div>
              </div>
              <div className="contentFEIT">
                <div className="headlineFEIT">AI &amp; Data Science</div>
              </div>
            </div>
          </div>
        </Link>

      </div>

      {/* ===== COLUMN 2 ===== */}
      <div className="list2FEIT">

        <Link to="/Cyber" className="listLinkFEIT">
          <div className="listItem1FEIT">
            <div className="stateLayerOverlayFEIT" />
            <div className="stateLayerFEIT">
              <div className="leadingElementFEIT">
                <div className="buildingBlocksmonogramFEIT">
                  <div className="initialFEIT">IT</div>
                </div>
              </div>
              <div className="contentFEIT">
                <div className="headlineFEIT">Cyber Security</div>
              </div>
            </div>
          </div>
        </Link>

        <Link to="/IE" className="listLinkFEIT">
          <div className="listItem1FEIT">
            <div className="stateLayerOverlayFEIT" />
            <div className="stateLayerFEIT">
              <div className="leadingElementFEIT">
                <div className="buildingBlocksmonogramFEIT">
                  <div className="initialFEIT">IE</div>
                </div>
              </div>
              <div className="contentFEIT">
                <div className="headlineFEIT">Smart Industry</div>
              </div>
              <div className="trailingElementFEIT" />
            </div>
          </div>
        </Link>

        <Link to="/IE" className="listLinkFEIT">
          <div className="listItem1FEIT">
            <div className="stateLayerOverlayFEIT" />
            <div className="stateLayerFEIT">
              <div className="leadingElementFEIT">
                <div className="buildingBlocksmonogramFEIT">
                  <div className="initialFEIT">IE</div>
                </div>
              </div>
              <div className="contentFEIT">
                <div className="headlineFEIT">Eco Industry</div>
              </div>
            </div>
          </div>
        </Link>

      </div>
    </div>
  );
};

export default FEIT_List;
