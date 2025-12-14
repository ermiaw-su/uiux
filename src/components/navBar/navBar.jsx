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

      <Link to="/Calendar" className="navItem calendar">
        CALENDAR
      </Link>
    </div>
  );
};

export default NavBar;
