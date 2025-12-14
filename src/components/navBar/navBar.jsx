import React from "react";
import { Link } from "react-router-dom";
import "./navBar.css";

import Logo from "./logo.png";

const NavBar = () => {
  return (
    <div className="sguProjectUiux11Parent">
      <Link to="/" className="sguProjectUiux11">
        <img className="sguProjectUiux11" alt="Logo" src={Logo} />
      </Link>

      <Link to="/Register" className="navItem about">
        REGISTER
      </Link>

      <Link to="/Program" className="navItem program">
        PROGRAM
      </Link>

      {/* ⬇️ EXTERNAL LINK */}
      <a
        href="https://sgu.ac.id/id/academic-services/academic-calendar/#1670206526109-b0a1fc4b-d592"
        className="navItem calendar"
        target="_blank"
        rel="noopener noreferrer"
      >
        CALENDAR
      </a>
    </div>
  );
};

export default NavBar;
