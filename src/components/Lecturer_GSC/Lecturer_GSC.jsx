import { FunctionComponent } from "react";
import "./Lecturer_GSC.css";

import buNila from "./buNila.png";
import buAulia from "./buAulia.png";
import buDebora from "./buDebora.png";
import buLoina from "./buLoina.png";

const Lecturer_GSC = () => {
  return (
    <div className="ourLecturerParentLGSC">
      <b className="ourLecturerLGSC">Our Lecturer</b>

      <div className="frameParentLGSC">
        <img className="frameChildLGSC" alt="" src={buNila}/>
        <img className="frameItemLGSC" alt="" src={buLoina}/>
        <img className="frameInnerLGSC" alt="" src={buDebora}/>

        <b className="drNilaKrisnawatiLGSC">
          Dr. Nila Krisnawati Hidayat, SE., MM.
        </b>

        <b className="loinaLaloloKrinaLGSC">
          Loina Lalolo Krina Perangin-angin, M.Si.
        </b>

        <b className="deborahNauliSLGSC">
          Deborah Nauli S., Ph.D
        </b>

        <b className="deanOfFacultyLGSC">
          Dean of Faculty of Business and Communication
        </b>

        <div className="buttonLGSC">
          <div className="button2LGSC">Detail</div>
        </div>

        <div className="button3LGSC">
          <div className="button2LGSC">Detail</div>
        </div>

        <div className="button5LGSC">
          <div className="button2LGSC">Detail</div>
        </div>

        <b className="headOfGlobalLGSC">
          Head of Global Strategic Communications
        </b>

        <b className="lecturerOfGlobalLGSC">
          Lecturer of Global Strategic Communications
        </b>

        <b className="seniorLecturerOfLGSC">
          Senior Lecturer of Global Strategic Communications
        </b>

        <img className="frameIconLGSC" alt="" src={buAulia}/>

        <b className="auliaPutriMeidinaLGSC">
          Aulia Putri Meidina, S.Sos., M.A
        </b>

        <div className="button7LGSC">
          <div className="button2LGSC">Detail</div>
        </div>
      </div>
    </div>
  );
};

export default Lecturer_GSC;
