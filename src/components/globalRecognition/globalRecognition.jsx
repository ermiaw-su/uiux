import React from "react";
import "./globalRecognition.css";

import Image13 from "./image 13.png";

const GlobalRecognition = () => {
  return (
    <div className="globalRecognitionParent">
      <b className="globalRecognition">GLOBAL RECOGNITION</b>

      <b className="discoverThePrestigious">
        Discover the prestigious awards and achievements that reveal our commitment to excellence in education.
      </b>

      <div className="frameChildGlobal" />

      <img className="image12Icon" alt="" src = {Image13} />
      <img className="image13Icon" alt="" src = {Image13} />
      <img className="image14Icon" alt="" src = {Image13} />

      <b className="of14131">
        <span>#</span>
        <span className="tangerang">
          <span className="spanGlobal">2 </span>
          <span>of 14,131</span>
        </span>
      </b>

      <b className="of10">
        <span>#</span>
        <span className="tangerang">
          <span className="spanGlobal">1 </span>
          <span>of 10</span>
        </span>
      </b>

      <b className="of562">
        <span>#</span>
        <span className="tangerang">
          <span className="spanGlobal">29 </span>
          <span>of 562</span>
        </span>
      </b>

      <b className="forNonAcademicProminence">
        For Non-academic Prominence
      </b>

      <b className="inTangerang">
        In <span className="tangerang">Tangerang</span>
      </b>

      <b className="inIndonesia">
        In <span className="tangerang">Indonesia</span>
      </b>
    </div>
  );
};

export default GlobalRecognition;