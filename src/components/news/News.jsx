import React from "react";
import "./News.css";

import news1 from "./image 78.png";
import news2 from "./image 80.png";
import news3 from "./image 80 (1).png";
import news4 from "./image 80 (2).png";
import news5 from "./image 80 (3).png";
import news6 from "./image 81.png";

const News = () => {
  return (
    <div className="latestNewsParentNews">
      <b className="latestNewsNews">Latest News!</b>

      <div className="frameParentNews">
        {/* CARD 1 */}
        <div className="badanSiberDanSandiNegaraParentNews">
          <img className="image80IconNews" alt="" src={news5} />
          <b className="badanSiberDanNews">
            Badan Siber dan Sandi Negara (BSSN) dan Swiss German University (SGU)
            Jalin Kerja Sama Strategis dalam Penguatan SDM dan Keamanan Siber
          </b>
        </div>

        {/* CARD 2 */}
        <div className="image78ParentNews">
          <img className="image78IconNews" alt="" src={news1} />
          <b className="rootcon19HackingNews">
            ROOTCON 19: Hacking, Learning, and Networking Across Borders
          </b>
        </div>

        {/* CARD 3 */}
        <div className="lit2ParentNews">
          <img className="image81IconNews" alt="" src={news6} />
          <b className="swissGermanUniversityNews">
            Swiss German University Contributes at APNIC 60: Academic Innovation
            for Global Cyber Resilience
          </b>
        </div>

        {/* CARD 4 */}
        <div className="sguAndStrategicPartnersDisParentNews">
          <img className="image80IconNews" alt="" src={news4} />
          <b className="badanSiberDanNews">
            SGU and Strategic Partners Discuss Indonesia's Digital Transformation,
            Prepare Master's Curriculum in Digital Transformation Management
          </b>
        </div>

        {/* CARD 5 */}
        <div className="sguDanGeraiLengkongLuncurkParentNews">
          <img className="image80IconNews" alt="" src={news3} />
          <b className="sguDanGeraiNews">
            SGU dan Gerai Lengkong Luncurkan Akademi Digital Berbasis AI untuk UMKM
            Tangsel
          </b>
        </div>

        {/* CARD 6 */}
        <div className="sguAndEndresshauserCollaboParentNews">
          <img className="image80IconNews" alt="" src={news2} />
          <b className="sguAndEndresshauserNews">
            SGU and Endress+hauser Collaborate to Develop Outstanding Human
            Resources for Industry 4.0
          </b>
        </div>
      </div>
    </div>
  );
};

export default News;
