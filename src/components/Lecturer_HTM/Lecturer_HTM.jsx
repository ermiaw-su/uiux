import React from "react";
import "./Lecturer_HTM.css";

import buNila from "./buNila.png";
import pakRobert from "./pakRobert.png";
import pakRashid from "./pakRashid.png";

const Lecturer_HTM = () => {
  return (
    <div className="ourLecturerParentLHTM">
      <b className="ourLecturerLHTM">Our Lecturer</b>

      <div className="frameParentLHTM">
        <img className="frameChildLHTM" alt="" src={buNila}/>
        <img className="frameItemLHTM" alt="" src={pakRobert}/>
        <img className="frameInnerLHTM" alt="" src={pakRashid}/>

        <b className="drNilaKrisnawatiLHTM">
          Dr. Nila Krisnawati Hidayat, SE., MM.
        </b>

        <b className="robertLaAreLHTM">
          Robert La Are SST. Par, M. Par.
        </b>

        <b className="rashidAlganiSugiriLHTM">
          Rashid Algani Sugiri, S.E., M.Par.
        </b>

        <b className="deanOfFacultyLHTM">
          Dean of Faculty of Business and Communication
        </b>

        <div className="buttonLHTM">
          <div className="button2LHTM">Detail</div>
        </div>

        <div className="button3LHTM">
          <div className="button2LHTM">Detail</div>
        </div>

        <div className="button5LHTM">
          <div className="button2LHTM">Detail</div>
        </div>

        <b className="headLHTM">Head</b>
        <b className="facultyMemberLHTM">Faculty Member</b>
      </div>
    </div>
  );
};

export default Lecturer_HTM;
