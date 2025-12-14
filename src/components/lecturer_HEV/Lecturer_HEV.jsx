import React from "react";
import "./Lecturer_HEV.css";

import pakMaula from "./pakMaula.png";
import buYunita from "./buYunita.png";
import pakErik from "./pakErik.png";
import pakBoris from "./pakBoris.png";
import pakDena from "./pakDena.png";
import pakHenry from "./pakHenry.png";
import pakLeo from "./pakLeo.png";
import pakRusman from "./pakRusman.png";

const Lecturer_HEV = () => {
  return (
    <div className="ourLecturerParentHEV">
      <b className="ourLecturerHEV">Our Lecturer</b>

      <div className="frameParentHEV">
        {/* TOP */}
        <img className="frameChildHEV" alt="" src={pakMaula}/>
        <b className="drMaulahikmahGalinium">
          Dr. Maulahikmah Galinium, S.Kom, M.Sc
        </b>
        <b className="deanOfFaculty">
          Dean of Faculty of Engineering and Information Technology
        </b>
        <div className="buttonHEV">
          <div className="button2HEV">Detail</div>
        </div>

        {/* MIDDLE */}
        <img className="frameItemHEV" alt="" src={buYunita}/>
        <img className="frameInnerHEV" alt="" src={pakErik}/>

        <b className="drYunitaUmniyatiHEV">
          Dr. Yunita Umniyati, S.Si., M.Sc
        </b>
        <b className="eriksonFSinaga">
          Erikson F. Sinaga, S.T., M.Kom.
        </b>

        <b className="head">Head</b>
        <b className="deputyHead">Deputy Head</b>

        <div className="button3HEV">
          <div className="button2HEV">Detail</div>
        </div>
        <div className="button5HEV">
          <div className="button2HEV">Detail</div>
        </div>

        {/* LOWER */}
        <img className="frameIconHEV" alt="" src={pakBoris}/>
        <img className="frameChild2HEV" alt="" src={pakLeo}/>
        <img className="frameChild6HEV" alt="" src={pakRusman}/>

        <b className="lecturerViceRector">Lecturer (Vice Rector)</b>
        <b className="lecturer3HEV">Lecturer</b>
        <b className="lecturer4HEV">Lecturer</b>

        <b className="leonardRusliPhdHEV">Leonard Rusli, Ph.D</b>
        <b className="drRusmanRusyadi">Dr. Rusman Rusyadi</b>
        <b className="edwardBorisP">Edward Boris P. Manurung, M.Eng</b>

        <div className="button7HEV">
          <div className="button2HEV">Detail</div>
        </div>
        <div className="button13HEV">
          <div className="button2HEV">Detail</div>
        </div>
        <div className="button15HEV">
          <div className="button2HEV">Detail</div>
        </div>

        {/* BOTTOM */}
        <img className="frameChild3HEV" alt="" src={pakDena}/>
        <img className="frameChild5HEV" alt="" src={pakHenry}/>

        <b className="lecturerHEV">Lecturer</b>
        <b className="lecturer2HEV">Lecturer</b>

        <b className="denaHendrianaBsc">
          Dena Hendriana, B.Sc., S.M., Sc.D.
        </b>
        <b className="drIrHenry">
          Dr. Ir. Henry Nasution, M.T, IPP
        </b>

        <div className="button9HEV">
          <div className="button2HEV">Detail</div>
        </div>
        <div className="button11HEV">
          <div className="button2HEV">Detail</div>
        </div>
      </div>
    </div>
  );
};

export default Lecturer_HEV;
