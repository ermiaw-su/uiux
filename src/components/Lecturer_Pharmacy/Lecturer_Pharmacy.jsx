import React from "react";
import "./Lecturer_Pharmacy.css";

import pakHery from "./pakHery.jpeg";
import Anonimus from "./Anonimus.png";
import buDiah from "./buDiah.png";
import buEvita from "./buEvita.png";
import pakSam from "./pakSam.png";
import pakIrvan from "./pakIrvan.png";

const Lecturer_PH = () => {
  return (
    <div className="ourLecturerParentLPH">
      <b className="ourLecturerLPH">Our Lecturer</b>

      <div className="frameParentLPH">
        {/* TOP */}
        <img className="frameChildLPH" src={pakHery} alt="" />

        <b className="drNilaKrisnawatiLPH">
          Dr. Hery Sutanto, S.Si., M.Si.
        </b>

        <b className="deanOfFacultyLPH">
          Dean of Faculty of Life Science & Technology
        </b>

        <div className="buttonLPH">
          <div className="button2LPH">Detail</div>
        </div>

        {/* MIDDLE */}
        <img className="frameItemLPH" src={buDiah} alt="" />
        <img className="frameInnerLPH" src={Anonimus} alt="" />

        <b className="drMunawarohZainalLPH">
          Dr.-Ing Diah Indriani Widiputri, ST., MSc
        </b>

        <b className="mochammadRiyadhRizkyLPH">
          Silvya Yusri, S.Si., M.T.
        </b>

        <b className="headLPH">Head</b>
        <b className="deputyHeadLPH">Deputy Head</b>

        <div className="button3LPH">
          <div className="button2LPH">Detail</div>
        </div>
        <div className="button5LPH">
          <div className="button2LPH">Detail</div>
        </div>

        {/* BOTTOM */}
        <img className="frameChild2LPH" src={pakSam} alt="" />
        <img className="frameIconLPH" src={buEvita} alt="" />
        <img className="frameChild3LPH" src={pakIrvan} alt="" />

        <b className="drAnthonStevanusLPH">
          Dr. Dipl. -Ing. Samuel P. Kusumocahyo
        </b>

        <b className="margarethaTpLinggaLPH">
          Dr. -Ing. Evita H. Legowo
        </b>

        <b className="diplIngPanjiMukadisLPH">
          Dr. Irvan Setiadi Kartawiria, S.T., M.Sc.
        </b>

        <b className="lecturerLPH">Lecturer</b>
        <b className="lecturer2LPH">Lecturer</b>
        <b className="lecturer3LPH">Lecturer</b>

        <div className="button7LPH">
          <div className="button2LPH">Detail</div>
        </div>
        <div className="button9LPH">
          <div className="button2LPH">Detail</div>
        </div>
        <div className="button11LPH">
          <div className="button2LPH">Detail</div>
        </div>
      </div>
    </div>
  );
};

export default Lecturer_PH;
