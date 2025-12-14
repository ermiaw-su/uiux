import React from "react";
import "./MoreAlumni.css";

import lilo from "./lilo.png";
import troy from "./troy.png";
import nopan from "./nopan.png";
import fabio from "./fabio.png";
import wesley from "./wesley.png";
import daniel from "./daniel.png";

const MoreAlumni = () => {
  return (
    <div className="STOframeParent">
      <div className="STOkhayliloAdimasPutraSurosoParent">
        <b className="STOkhayliloAdimasPutra">
          Khaylilo Adimas Putra Suroso
        </b>
        <b className="STOuiDesignerAt">UI Designer at TokoPedia</b>
        <b className="STOorleanWesleyIs">
          Khaylilo Adimas Putra Suroso is one of SGU's alumni who graduated in
          the fields of Information Technology, Artificial Intelligence, and
          Data Science. Currently, Khaylilo works at Tokopedia as a User
          Interface Designer (UI Designer). Khaylilo also has experience at
          several companies thanks to the internships he did during his studies
          at SGU.
        </b>
        <img className="STOuntitledDesign1" alt="" src={lilo}/>
      </div>

      <div className="STOfabioNicholasKhoParent">
        <b className="STOkhayliloAdimasPutra">Fabio Nicholas Kho</b>
        <b className="STOuiDesignerAt">
          Data Analyst at PT. Chair Destroyer
        </b>
        <b className="STOorleanWesleyIs">
          Fabio Nicholas Kho is one of SGU's alumni who graduated in the fields
          of Information Technology, Artificial Intelligence, and Data Science.
          Currently, Fabio works at PT. Chair Destroyer as a Data Analyst. Fabio
          also has experience at several companies thanks to the internships he
          did during his studies at SGU.
        </b>
        <img className="STOframeChild" alt="" src={fabio}/>
      </div>

      <div className="STOdanielMatthewKarmantoParent">
        <b className="STOkhayliloAdimasPutra">
          Daniel Matthew Karmanto
        </b>
        <b className="STOuiDesignerAt">
          Business Consultant at Indodax
        </b>
        <b className="STOorleanWesleyIs">
          Daniel Matthew Karmanto is one of SGU's alumni who graduated in the
          fields of Information Technology, Technopreneurship. Currently, Daniel
          works at Indodax as a Business Consultant. Daniel also has experience
          at several companies thanks to the internships he did during his
          studies at SGU.
        </b>
        <img className="STOframeChild" alt="" src={daniel}/>
      </div>

      <div className="STOorleanWesleyParent">
        <b className="STOkhayliloAdimasPutra">Orlean Wesley</b>
        <b className="STOuiDesignerAt">Data Analyst at Cygames</b>
        <b className="STOorleanWesleyIs">
          Orlean Wesley is one of SGU's alumni who graduated in the fields of
          Information Technology, Artificial Intelligence, and Data Science.
          Currently, Wesley works at Cygames as a Data Analyst. Wesley also has
          experience at several companies thanks to the internships he did
          during his studies at SGU.
        </b>
        <img className="STOframeChild" alt="" src={wesley}/>
      </div>

      <div className="STOtroyAlexiusParent">
        <b className="STOkhayliloAdimasPutra">Troy Alexius</b>
        <b className="STOuiDesignerAt">
          Cyber Security at Pentagon
        </b>
        <img className="STOuntitledDesign11" alt="" src={troy}/>
        <b className="STOtroyAlexiusIs">
          Troy Alexius is a graduate of SGU with a major in Information
          Technology Cybersecurity. He currently works for the United States
          Department of Defense. To achieve what he has accomplished, he gained
          a lot of experience during his internship while studying at SGU.
        </b>
      </div>

      <div className="STOaureliusDonovanParent">
        <b className="STOaureliusDonovan">Aurelius Donovan</b>
        <b className="STOdataScientistAt">
          Data Scientist at ONIC
        </b>
        <img className="STOuntitledDesign21" alt="" src={nopan}/>
        <b className="STOaureliusDonovanIs">
          Aurelius Donovan is a data scientist at ONIC in the Mobile Legends
          division. Aurelius graduated from SGU with a degree in Information
          Technology, Artificial Intelligence, and Data Science. Before working
          at ONIC, Aurelius also worked at several companies and gained a lot of
          experience there thanks to his internship while studying at SGU.
        </b>
      </div>

      <b className="STOalumniStory">Alumni Story</b>
    </div>
  );
};

export default MoreAlumni;
