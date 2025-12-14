import React from "react";
import "./lecturer_IT.css";

import pakMaula from "./pakMaula.png";
import pakKho from "./pakKho.png";
import koJoseph from "./koJoseph.png";
import pakJames from "./pakJames.png";
import pakCharles from "./pakCharles.png";
import pakKalpin from "./pakKalpin.png";
import pakIpung from "./pakIpung.png";
import pakAmin from "./pakAmin.png";
import pakEka from "./pakEka.png";

const Lecturer_IT = () => {
  return (
    <div className="ourLecturerParentIT">
      <b className="ourLecturerIT">Our Lecturer</b>

      <div className="frameParentIT">
        <img className="frameChildIT" src={pakMaula} alt="" />
        <img className="frameItemIT" src={pakKho} alt="" />
        <img className="frameInnerIT" src={koJoseph} alt="" />

        <b className="drMaulahikmahGalinium">
          Dr. Maulahikmah Galinium, S.Kom, M.Sc
        </b>
        <b className="diplInfIEng">Dipl.-Inf I Eng Kho</b>
        <b className="josephAndreasSkom">
          Joseph Andreas S.Kom., B.Eng., M.Sc.
        </b>

        <b className="deanOfFaculty">
          Dean of Faculty of Engineering and Information Technology
        </b>

        <div className="buttonIT"><div className="button2IT">Detail</div></div>
        <div className="button3IT"><div className="button2IT">Detail</div></div>
        <div className="button5IT"><div className="button2IT">Detail</div></div>

        <b className="head">Head</b>
        <b className="deputyHead">Deputy Head</b>
        <b className="lecturerViceRector">Lecturer (Vice Rector)</b>
        <b className="lecturerIT">Lecturer</b>
        <b className="lecturer2IT">Lecturer</b>
        <b className="lecturer3IT">Lecturer</b>
        <b className="lecturer4IT">Lecturer</b>
        <b className="lecturer5IT">Lecturer</b>

        <img className="frameIconIT" src={pakJames} alt="" />
        <img className="frameChild2IT" src={pakAmin} alt="" />
        <img className="frameChild3IT" src={pakIpung} alt="" />
        <img className="frameChild5IT" src={pakCharles} alt="" />
        <img className="frameChild6IT" src={pakEka} alt="" />
        <img className="frameChild7IT" src={pakKalpin} alt="" />

        <b className="associateProfessorJames">
          Associate Professor James <br />
          Purnama, S.Kom, M.Kom, M.Sc.
        </b>

        <b className="drIrMohammad">Dr. Ir. Mohammad A Soetomo, DSc</b>
        <b className="drIrHeru">Dr. Ir. Heru Purnomo Ipung, M.Eng</b>
        <b className="drIrCharles">
          Dr. Ir. Charles Lim, M.Sc., B.Sc., CSAP, Security+, CySA+
        </b>
        <b className="drEkaBudiarto">Dr. Eka Budiarto, S.T., M.Sc.</b>
        <b className="kalpinErlanggaSilaen">
          Kalpin Erlangga Silaen, S.Si., M.Kom., CISSP
        </b>

        <div className="button7IT"><div className="button2IT">Detail</div></div>
        <div className="button9IT"><div className="button2IT">Detail</div></div>
        <div className="button11IT"><div className="button2IT">Detail</div></div>
        <div className="button13IT"><div className="button2IT">Detail</div></div>
        <div className="button15IT"><div className="button2IT">Detail</div></div>
        <div className="button17IT"><div className="button2IT">Detail</div></div>
      </div>
    </div>
  );
};

export default Lecturer_IT;
