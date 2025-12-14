import React from "react";
import { Link } from "react-router-dom";
import "./faculties.css";

import FEIT from "./feit.png";
import FBC from "./fbc.png";
import FLST from "./flst.png";

const Faculties = () => {
  return (
    <div className="facultiesParentFC">
      <b className="facultiesFC">FACULTIES</b>

      <div className="rectangleParentFC">

        {/* FEIT */}
        <Link to="/FEIT" className="facultyLinkFC">
          <img className="frameChildFC" alt="FEIT" src={FEIT} />
          <div className="themeButtonFC">
            <div className="buttonFC">View More</div>
          </div>
        </Link>

        {/* FBC */}
        <Link to="/FBC" className="facultyLinkFC">
          <img className="frameItemFC" alt="FBC" src={FBC} />
          <div className="themeButton2FC">
            <div className="buttonFC">View More</div>
          </div>
        </Link>

        {/* FLST */}
        <Link to="/FLST" className="facultyLinkFC">
          <img className="frameInnerFC" alt="FLST" src={FLST} />
          <div className="themeButton3FC">
            <div className="buttonFC">View More</div>
          </div>
        </Link>

      </div>
    </div>
  );
};

export default Faculties;
