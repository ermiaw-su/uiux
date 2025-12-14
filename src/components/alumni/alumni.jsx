import React from "react";
import { Link } from "react-router-dom";
import "./alumni.css";

import lilo from "./lilo.png";
import troy from "./troy.png";
import nopan from "./nopan.png";

const Alumni = () => {
  return (
    <div className="ALUsguAlumniParent">
      <b className="ALUsguAlumni">SGU ALUMNI</b>

      <div className="ALUframeParent">
        {/* CARD 1 */}
        <div className="ALUkhayliloAdimasPutraSurosoParent">
          <img className="ALUuntitledDesign1" alt="" src={lilo} />

          <b className="ALUkhayliloAdimasPutra">
            Khaylilo Adimas Putra Suroso
          </b>

          <b className="ALUuiDesignerAt">UI Designer at Tokopedia</b>

          <b className="ALUkhayliloAdimasPutra2">
            Khaylilo Adimas Putra Suroso is one of SGU's alumni who graduated in the fields of Information Technology, Artificial Intelligence, and Data Science. Currently, Khaylilo works at Tokopedia as a User Interface Designer (UI Designer). Khaylilo also has experience at several companies thanks to the internships he did during his studies at SGU.
          </b>
        </div>

        {/* CARD 2 */}
        <div className="ALUtroyAlexiusParent">
          <img className="ALUuntitledDesign11" alt="" src={troy} />

          <b className="ALUkhayliloAdimasPutra">Troy Alexius</b>

          <b className="ALUuiDesignerAt">Cyber Security at Pentagon</b>

          <b className="ALUtroyAlexiusIs">
            Troy Alexius is a graduate of SGU with a major in Information Technology Cybersecurity. He currently works for the United States Department of Defense. To achieve what he has accomplished, he gained a lot of experience during his internship while studying at SGU.
          </b>
        </div>

        {/* CARD 3 */}
        <div className="ALUaureliusDonovanParent">
          <img className="ALUuntitledDesign21" alt="" src={nopan} />

          <b className="ALUaureliusDonovan">Aurelius Donovan</b>

          <b className="ALUdataScientistAt">Data Scientist at ONIC</b>

          <b className="ALUaureliusDonovanIs">
            Aurelius Donovan is a data scientist at ONIC in the Mobile Legends division. Aurelius graduated from SGU with a degree in Information Technology, Artificial Intelligence, and Data Science. Before working at ONIC, Aurelius also worked at several companies and gained a lot of experience there thanks to his internship while studying at SGU.
          </b>
        </div>

        {/* VIEW MORE */}
        <Link to="/MoreAlumni" className="ALUviewMore">
          View More
        </Link>
      </div>
    </div>
  );
};

export default Alumni;
