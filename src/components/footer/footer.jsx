import React from "react";
import "./footer.css";

import logo from "./rown (10) 1.png";
import phone from "./rown (12) 1.png";
import instagram from "./rown (14) 1.png";
import facebook from "./rown (15) 1.png";
import twitter from "./rown (16) 1.png";
import youtube from "./rown (17) 1.png";
import linkedin from "./rown (18) 1.png";

const Footer = () => {
  return (
    <div className="rown101Parent">
      <img className="rown101" src={logo} alt="SGU Logo" />

      <div className="homePage">Home Page</div>
      <div className="academicCalendar">Academic Calendar</div>
      <div className="careersAtSgu">Careers at SGU</div>
      <div className="almamaterInformation">Almamater Information</div>
      <div className="scholarshipFT">Scholarship</div>

      <b className="location">LOCATION</b>
      <div className="theProminenceTower">
        The Prominence Tower Alam Sutera. Kota Tangerang, Banten 15143
      </div>

      <b className="contact">CONTACT</b>
      <div className="div">+62 21 2977 9596 / 9597</div>
      <div className="admissionsguacid">admission@sgu.ac.id</div>

      <b className="followUsOn">FOLLOW US ON</b>
      <b className="socialMedia">SOCIAL MEDIA</b>

      {/* SOCIAL ICONS */}
      <a
        href="https://www.instagram.com/swissgermanuniv?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
        target="_blank"
        rel="noopener noreferrer"
      >
        <img className="rown141" src={instagram} alt="SGU Instagram" />
      </a>

      <a
        href="https://www.youtube.com/redirect?event=channel_description&redir_token=QUFFLUhqbHpHWFZIaXVYMlFDRUFRMjlWaXUwSU11THlBZ3xBQ3Jtc0ttMGo1dmliNUcyQzdwWGI2eDNiTF94VENqSk14Y0VUY3lNRmREQUtGR1h2SnVieU9PeTFOc1ZIZ1JjLWFCVlNucXMwQWJtajhhNjhPeTFvUFk3WEw3cVJTd1VER1RlT2d0MlptTUVVLV9WSVFXb2xaSQ&q=http%3A%2F%2Fwww.facebook.com%2Fswissgermanuniv"
        target="_blank"
        rel="noopener noreferrer"
      >
        <img className="rown151" src={facebook} alt="SGU Facebook" />
      </a>

      <a
        href="https://www.youtube.com/redirect?event=channel_description&redir_token=QUFFLUhqa2U2dklOZ1VmYzdrQm9KM2xvakpzX1QtNFdtZ3xBQ3Jtc0tuSkxXaTd6MVRTNDh6a29JZEIzWUV2Vy00ZWpTM3I0QUhGLU9TN0ZsZk9rSmtuOGp5eXpGSzkzQ2lUbzdRNDNKTnhNbU40ejZWcTZjTzExbTk0elhDMFZfV2czYTl6MDQ0SEp1Z3J3NDVZc25FLVloRQ&q=http%3A%2F%2Fwww.twitter.com%2Fswissgermanuniv"
        target="_blank"
        rel="noopener noreferrer"
      >
        <img className="rown161" src={twitter} alt="SGU Twitter" />
      </a>

      <a
        href="https://youtu.be/KP9gs953tQg?si=l_8qrwA45g4vGune"
        target="_blank"
        rel="noopener noreferrer"
      >
        <img className="rown171" src={youtube} alt="SGU YouTube" />
      </a>

      <a
        href="https://www.linkedin.com/school/swiss-german-university/?originalSubdomain=id"
        target="_blank"
        rel="noopener noreferrer"
      >
        <img className="rown181" src={linkedin} alt="SGU LinkedIn" />
      </a>

      {/* PHONE ICON */}
      <img className="rown121" src={phone} alt="Phone" />
    </div>
  );
};

export default Footer;
