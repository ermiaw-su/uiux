import React from "react";
import "./Lecturer_FT.css";

import pakHery from "./pakHery.jpeg";
import Anonimus from "./Anonimus.png";
import buDella from "./buDella.png";
import buFiliana from "./buFiliana.png";
import buMaria from "./buMaria.png";
import pakAbdul from "./pakAbdul.png";
import pakIrvan from "./pakIrvan.png";

const Lecturer_FT = () => {
  return (
    <div className="ourLecturerParentLFT">
      <b className="ourLecturerLFT">Our Lecturer</b>

      <div className="frameParentLFT">
        <img className="frameChildLFT" src={pakHery} alt="" />
        <img className="frameItemLFT" src={pakIrvan} alt="" />
        <img className="frameInnerLFT" src={buDella} alt="" />

        <b className="drMaulahikmahGalinium">
          Dr. Hery Sutanto, S.Si., M.Si.
        </b>
        <b className="diplInfIEng">
          Dr. Irvan Setiadi Kartawiria, S.T., M.Sc.
        </b>
        <b className="josephAndreasSkom">
          Della Rahmawati, S.Si, M.Si, PhD
        </b>

        <b className="deanOfFaculty">
          Dean of Faculty of Life Science & Technology
        </b>

        <div className="buttonLFT"><div className="button2LFT">Detail</div></div>
        <div className="button3LFT"><div className="button2LFT">Detail</div></div>
        <div className="button5LFT"><div className="button2LFT">Detail</div></div>

        <b className="headLFT">Head</b>
        <b className="deputyHeadLFT">Deputy Head</b>
        <b className="lecturerViceRectorLFT">Lecturer</b>
        <b className="lecturerLFT">Lecturer</b>
        <b className="lecturer2LFT">Lecturer</b>
        <b className="lecturer3LFT">Lecturer</b>
        <b className="lecturer4LFT">Lecturer</b>
        <b className="lecturer5LFT">Lecturer</b>

        <img className="frameIconLFT" src={buFiliana} alt="" />
        <img className="frameChild2LFT" src={pakAbdul} alt="" />
        <img className="frameChild3LFT" src={buMaria} alt="" />
        <img className="frameChild5LFT" src={Anonimus} alt="" />
        <img className="frameChild6LFT" src={Anonimus} alt="" />
        <img className="frameChild7LFT" src={Anonimus} alt="" />

        <b className="associateProfessorJames">
          Dr. rer. nat. Filiana Santoso
        </b>
        <b className="drIrMohammad">
          Dr. Ir. Abdullah Muzi Marpaung, MP.
        </b>
        <b className="drIrHeru">
          Maria D.P.T. Gunawan, M.Sc, Ph.D.
        </b>
        <b className="drIrCharles">
          Tabligh Permana, S.Si., M.Si.
        </b>
        <b className="drEkaBudiarto">
          Febbyandi Isnanda Pandiangan, S.Gz., M.Sc.
        </b>
        <b className="kalpinErlanggaSilaen">
          Elisabeth Kartika Prabawati, STP., MFoodSt., Ph.D
        </b>

        <div className="button7LFT"><div className="button2LFT">Detail</div></div>
        <div className="button9LFT"><div className="button2LFT">Detail</div></div>
        <div className="button11LFT"><div className="button2LFT">Detail</div></div>
        <div className="button13LFT"><div className="button2LFT">Detail</div></div>
        <div className="button15LFT"><div className="button2LFT">Detail</div></div>
        <div className="button17LFT"><div className="button2LFT">Detail</div></div>
      </div>
    </div>
  );
};

export default Lecturer_FT;
