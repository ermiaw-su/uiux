import React from "react";
import "./Lecturer_BM.css";

import buNila from "./buNila.png";
import buMun from "./buMun.png";
import pakRizki from "./pakRizki.png";
import buMar from "./buMar.png";
import pakAnthon from "./pakAnthon.png";
import pakPanji from "./pakPanji.png";

const Lecturer_BM = () => {
  return (
    <div className="ourLecturerParentLBM">
      <b className="ourLecturerLBM">Our Lecturer</b>

      <div className="frameParentLBM">
        {/* TOP */}
        <img className="frameChildLBM" src={buNila} alt="" />

        <b className="drNilaKrisnawatiLBM">
          Dr. Nila Krisnawati Hidayat, SE., MM.
        </b>

        <b className="deanOfFacultyLBM">
          Dean of Faculty of Business and Communication
        </b>

        <div className="buttonLBM">
          <div className="button2LBM">Detail</div>
        </div>

        {/* MIDDLE */}
        <img className="frameItemLBM" src={buMun} alt="" />
        <img className="frameInnerLBM" src={pakRizki} alt="" />

        <b className="drMunawarohZainalLBM">
          Dr. Munawaroh Zainal, S.E., M.M.
        </b>

        <b className="mochammadRiyadhRizkyLBM">
          Mochammad Riyadh Rizky Adam, S.T., M.S.M.
        </b>

        <b className="headLBM">Head</b>
        <b className="deputyHeadLBM">Deputy Head</b>

        <div className="button3LBM">
          <div className="button2LBM">Detail</div>
        </div>
        <div className="button5LBM">
          <div className="button2LBM">Detail</div>
        </div>

        {/* BOTTOM */}
        <img className="frameChild2LBM" src={pakAnthon} alt="" />
        <img className="frameIconLBM" src={buMar} alt="" />
        <img className="frameChild3LBM" src={pakPanji} alt="" />

        <b className="drAnthonStevanusLBM">
          Dr. Anthon Stevanus Tondo, S.E., M.B.A.
        </b>

        <b className="margarethaTpLinggaLBM">
          Margaretha T.P. Lingga, MM.
        </b>

        <b className="diplIngPanjiMukadisLBM">
          Dipl-Ing Panji Mukadis, S.Kom., MM
        </b>

        <b className="lecturerLBM">Lecturer</b>
        <b className="lecturer2LBM">Lecturer</b>
        <b className="lecturer3LBM">Lecturer</b>

        <div className="button7LBM">
          <div className="button2LBM">Detail</div>
        </div>
        <div className="button9LBM">
          <div className="button2LBM">Detail</div>
        </div>
        <div className="button11LBM">
          <div className="button2LBM">Detail</div>
        </div>
      </div>
    </div>
  );
};

export default Lecturer_BM;
