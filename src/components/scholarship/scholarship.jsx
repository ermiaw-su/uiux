import React from "react";
import { Link } from "react-router-dom";
import "./scholarship.css";

import s1 from "./s1.png";
import s2 from "./s2.png";
import s3 from "./s3.png";
import s4 from "./s4.png";

import f1 from "./f1.png";
import f2 from "./f2.png";
import f3 from "./f3.png";
import f4 from "./f4.png";

const Scholarship = () => {
  return (
    <div className="scholarshipFacilitiesParent">
      <b className="scholarshipFacilities">SCHOLARSHIP - FACILITIES</b>

      <div className="frameParentSH">
        {/* ================= SCHOLARSHIP ================= */}
        <div className="scholarshipParent">
          <b className="scholarship">SCHOLARSHIP</b>

          <div className="lineSH" />
          <div className="line2SH" />
          <div className="line3SH" />

          <b className="howToGet">How To Get Scholarship</b>
          <b className="academicScholarship">Academic Scholarship</b>

          <b className="nonAcademicScholarship">
            <span className="nonAcademicScholarshipTxtContainer">
              <span>Non-Academic </span>
              <span className="scholarship2">Scholarship</span>
            </span>
          </b>

          {/* Details -> /Scholar */}
          <Link to="/Scholar" className="themeButtonSH">
            <div className="buttonSH">Details</div>
          </Link>

          <Link to="/Scholar" className="themeButton2SH">
            <div className="buttonSH">Details</div>
          </Link>

          <Link to="/Scholar" className="themeButton3SH">
            <div className="buttonSH">Details</div>
          </Link>

          <img className="rown31" alt="" src={s3} />
          <img className="rown44" alt="" src={s4} />
          <img className="rown1Icon" alt="" src={s1} />
          <img className="rown12" alt="" src={s2} />
        </div>

        {/* ================= SURROUNDINGS ================= */}
        <div className="surroundingsParent">
          <b className="surroundings">SURROUNDINGS</b>

          <div className="line4SH" />
          <div className="line5SH" />
          <div className="line6SH" />

          <img className="rown54" alt="" src={f2} />
          <img className="rown72" alt="" src={f3} />
          <img className="rown82" alt="" src={f4} />

          <b className="varietyFoodAnd">Variety Food and Beverages</b>
          <b className="apartmentAndHouses">Apartment and Houses</b>
          <b className="easyAccess">Easy Access</b>

          {/* Details sesuai category */}
          <Link to="Restaurant" className="themeButton4SH">
            <div className="buttonSH">Details</div>
          </Link>

          <Link to="/Apartment" className="themeButton5SH">
            <div className="buttonSH">Details</div>
          </Link>

          <Link to="/Transportation" className="themeButton6SH">
            <div className="buttonSH">Details</div>
          </Link>
        </div>

        <img className="rown11" alt="" src={f1} />
      </div>
    </div>
  );
};

export default Scholarship;
