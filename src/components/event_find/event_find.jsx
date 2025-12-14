import React from "react";
import "./event_find.css";

import logo1 from "./Icon (2).svg";
import logo2 from "./Icon (3).svg";
import logo3 from "./Icon (4).svg";

const Event_Find = () => {
  return (
    <div className="findTheEventParent">
      <b className="findTheEvent">Find The Event!</b>

      <div className="categoryParentEvent">
        <div className="categoryEvent">Category</div>
        <div className="dateEvent">Date</div>
        <div className="searchByTitleEvent">Search by Title</div>

        {/* Category dropdown */}
        <div className="menuEvent">
          <div className="list1Event">
            <div className="menuItem01FirstEvent">
              <div className="contentEvent">
                <div className="stateLayerEvent">
                  <div className="leadingElementEvent">
                    <img className="iconEvent" alt="" src={logo3}/>
                  </div>
                  <div className="content2Event">
                    <div className="labelEvent">All</div>
                  </div>
                  <div className="trailingElementEvent">
                    <img className="iconEvent" alt="" src={logo1}/>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Date dropdown */}
        <div className="menu2Event">
          <div className="list1Event">
            <div className="menuItem01FirstEvent">
              <div className="contentEvent">
                <div className="stateLayerEvent">
                  <div className="leadingElementEvent">
                    <img className="iconEvent" alt="" src={logo3}/>
                  </div>
                  <div className="content2Event">
                    <div className="labelEvent">All</div>
                  </div>
                  <div className="trailingElementEvent">
                    <img className="iconEvent" alt="" src={logo1}/>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Search bar */}
        <div className="searchBarEvent">
          <div className="stateLayer3Event">
            <div className="leadingIconEvent" />
            <div className="content5Event">
              <div className="supportingTextEvent" />
            </div>
            <div className="trailingElementsEvent">
              <div className="stTrailingIconEvent">
                <img className="contentIconEvent" alt="" src={logo2}/>
              </div>
            </div>
          </div>
        </div>

        {/* Search button */}
        <div className="buttonEvent">
          <div className="button2Event">Search</div>
        </div>
      </div>
    </div>
  );
};

export default Event_Find;
