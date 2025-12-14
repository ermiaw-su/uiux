import React from "react";
import "./Lecturer_IE.css";

import pakMaula from "./pakMaula.png";
import pakAdit from "./pakAdit.png";
import buTri from "./buTri.png";
import pakEka from "./pakEka.png";
import buTanika from "./buTanika.png";
import pakGunawan from "./pakGunawan.png";
import ivan from "./ivan.png";
import buYunita from "./buYunita.png";
import pakLeo from "./pakLeo.png";

const Lecturer_IE = () => {
  return (
    <div className="ourLecturerParentLIE">
      <b className="ourLecturerLIE">Our Lecturer</b>

      <div className="frameParentLIE">
        {/* TOP */}
        <img className="frameChildLIE" src={pakMaula} alt="" />
        <b className="drMaulahikmahGalinium">
          Dr. Maulahikmah Galinium, S.Kom, M.Sc
        </b>
        <b className="deanOfFaculty">
          Dean of Faculty of Engineering and Information Technology
        </b>
        <div className="buttonLIE"><div className="button2LIE">Detail</div></div>

        {/* HEAD & DEPUTY */}
        <img className="frameItemLIE" src={pakAdit} alt="" />
        <img className="frameInnerLIE" src={buTri} alt="" />

        <b className="drEngAditya">
          Dr. Eng. Aditya T. Pratama, S.Si., M.T.
        </b>
        <b className="irTriartiSaraswati">
          Ir. Triarti Saraswati, M.Eng.
        </b>

        <b className="headLIE">Head</b>
        <b className="deputyHeadLIE">Deputy Head</b>

        <div className="button3LIE"><div className="button2LIE">Detail</div></div>
        <div className="button5LIE"><div className="button2LIE">Detail</div></div>

        {/* LECTURER ROW 1 */}
        <img className="frameChild2LIE" src={pakEka} alt="" />
        <img className="frameIconLIE" src={buTanika} alt="" />
        <img className="frameChild7LIE" src={pakLeo} alt="" />

        <b className="lecturerLIE">Lecturer</b>
        <b className="lecturer5LIE">Lecturer</b>
        <b className="lecturer6LIE">Lecturer</b>

        <b className="drEkaBudiarto">Dr. Eka Budiarto, S.T., M.Sc.</b>
        <b className="assocProfDr">
          Assoc. Prof. Dr. Tanika D. Sofianti, S.T., M.T.
        </b>
        <b className="leonardRusliPhd">Leonard Rusli, Ph.D</b>

        <div className="button7LIE"><div className="button2LIE">Detail</div></div>
        <div className="button15LIE"><div className="button2LIE">Detail</div></div>
        <div className="button17LIE"><div className="button2LIE">Detail</div></div>

        {/* LECTURER ROW 2 */}
        <img className="frameChild3LIE" src={pakGunawan} alt="" />
        <img className="frameChild5LIE" src={ivan} alt="" />
        <img className="frameChild6LIE" src={buYunita} alt="" />

        <b className="lecturer2LIE">Lecturer</b>
        <b className="lecturer3LIE">Lecturer</b>
        <b className="lecturer4LIE">Lecturer</b>

        <b className="gunawanZuardiMt">Gunawan Zuardi, M.T, M.Sc</b>
        <b className="ivanKurniawanSt">
          Ivan Kurniawan, S.T., B.Eng., M.T., M.B.A.
        </b>
        <b className="drYunitaUmniyati">
          Dr. Yunita Umniyati, S.Si., M.Sc
        </b>

        <div className="button9LIE"><div className="button2LIE">Detail</div></div>
        <div className="button11LIE"><div className="button2LIE">Detail</div></div>
        <div className="button13LIE"><div className="button2LIE">Detail</div></div>
      </div>
    </div>
  );
};

export default Lecturer_IE;
