import React from "react";
import "./rectorGreetings.css";

import rector from "./rector.png";

const rectorGreetings = () => {
  return (
    <div className="greetingFromOurRectorParent">
      <b className="greetingFromOur">GREETING FROM OUR RECTOR</b>

      <div className="frameChildRector" />

      <img className="rown91" alt="" src = {rector}/>

      <b className="loremIpsumDolor">
        “Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris ac
        pulvinar justo, vitae ultricies enim. Cras eu est sit amet velit vehicula
        pharetra eu non mauris. Duis eu ante sed massa suscipit lacinia. Cras
        varius ac eros at semper. Nullam interdum convallis nunc, vitae lacinia
        eros vestibulum eget. Proin imperdiet, arcu at molestie blandit, quam
        lectus ornare eros, at dapibus lorem mi ut velit. Morbi aliquet lectus id
        odio dictum, eget porta nisl laoreet. Morbi consequat ipsum a turpis
        pretium blandit. Nam dapibus mi sit amet purus blandit ultricies. Fusce
        elementum eleifend ullamcorper. Morbi quis neque ac risus suscipit
        condimentum. Donec facilisis faucibus tellus sit amet viverra. Curabitur
        hendrerit gravida ante. Aliquam posuere rutrum ante sit amet lobortis.”
      </b>
    </div>
  );
};

export default rectorGreetings;