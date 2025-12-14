import React from "react";
import { Link } from "react-router-dom";
import "./FBC_List.css";

const FBC_List = () => {
  return (
    <div className="listParentFBC">

      <div className="listFBC">

        {/* Business & Management */}
        <Link to="/BM" className="listLinkFBC">
          <div className="listItem1FBC">
            <div className="stateLayerOverlayFBC" />
            <div className="stateLayerFBC">
              <div className="leadingElementFBC">
                <div className="buildingBlocksmonogramFBC">
                  <div className="initialFBC">BM</div>
                </div>
              </div>
              <div className="contentFBC">
                <div className="headlineFBC">Business &amp; Management</div>
              </div>
            </div>
          </div>
        </Link>

        {/* Business Accounting */}
        <Link to="/BM" className="listLinkFBC">
          <div className="listItem1FBC">
            <div className="stateLayerOverlayFBC" />
            <div className="stateLayerFBC">
              <div className="leadingElementFBC">
                <div className="buildingBlocksmonogramFBC">
                  <div className="initialFBC">BA</div>
                </div>
              </div>
              <div className="contentFBC">
                <div className="headlineFBC">Business Accounting</div>
              </div>
            </div>
          </div>
        </Link>

        {/* Digital Communication & Media */}
        <Link to="/BM" className="listLinkFBC">
          <div className="listItem1FBC">
            <div className="stateLayerOverlayFBC" />
            <div className="stateLayerFBC">
              <div className="leadingElementFBC">
                <div className="buildingBlocksmonogramFBC">
                  <div className="initialFBC">DCM</div>
                </div>
              </div>
              <div className="contentFBC">
                <div className="headlineFBC">
                  Digital Communication &amp; Media
                </div>
              </div>
              <div className="trailingElementFBC" />
            </div>
          </div>
        </Link>

      </div>

      <div className="list2FBC">

        {/* Hotel & Tourism Management */}
        <Link to="/HTM" className="listLinkFBC">
          <div className="listItem1FBC">
            <div className="stateLayerOverlayFBC" />
            <div className="stateLayerFBC">
              <div className="leadingElementFBC">
                <div className="buildingBlocksmonogramFBC">
                  <div className="initialFBC">HTM</div>
                </div>
              </div>
              <div className="contentFBC">
                <div className="headlineFBC">
                  Hotel and Tourism Management
                </div>
              </div>
            </div>
          </div>
        </Link>

        {/* International Culinary Business */}
        <Link to="/ICB" className="listLinkFBC">
          <div className="listItem1FBC">
            <div className="stateLayerOverlayFBC" />
            <div className="stateLayerFBC">
              <div className="leadingElementFBC">
                <div className="buildingBlocksmonogramFBC">
                  <div className="initialFBC">ICB</div>
                </div>
              </div>
              <div className="contentFBC">
                <div className="headlineFBC">
                  International Culinary Business
                </div>
              </div>
              <div className="trailingElementFBC" />
            </div>
          </div>
        </Link>

      </div>

      {/* Global Strategic Communication */}
      <Link to="/GSC" className="listLinkFBC">
        <div className="listItem4FBC">
          <div className="stateLayerOverlayFBC" />
          <div className="stateLayerFBC">
            <div className="leadingElementFBC">
              <div className="buildingBlocksmonogramFBC">
                <div className="initialFBC">GSC</div>
              </div>
            </div>
            <div className="content6FBC">
              <div className="headlineFBC">
                Global Strategic Communication
              </div>
            </div>
          </div>
        </div>
      </Link>

    </div>
  );
};

export default FBC_List;
