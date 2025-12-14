import React from "react";
import "./Register.css";

const Register = () => {
  return (
    <div className="registerParent">
      <b className="register">Register</b>

      <div className="fullNameParent">
        <b className="fullName">Full Name:</b>
        <b className="highschool">Highschool:</b>
        <b className="whatsapp">What’sApp:</b>
        <b className="email">Email:</b>

        <div className="buttonDanger">
          <div className="buttonRT">Button</div>
        </div>

        {/* Full Name Input */}
        <div className="formNewsletter">
          <div className="inputFieldRT">
            <div className="inputRT">
              <input
                type="text"
                placeholder="Your Full Name"
                className="valueRT"
              />
            </div>
          </div>
        </div>

        {/* Highschool Input */}
        <div className="formNewsletter2RT">
          <div className="inputFieldRT">
            <div className="input2RT">
              <input
                type="text"
                placeholder="Your Highschool"
                className="valueRT"
              />
            </div>
          </div>
        </div>

        {/* WhatsApp Input */}
        <div className="formNewsletter3RT">
          <div className="inputFieldRT">
            <div className="inputRT">
              <input
                type="text"
                placeholder="Your WhatsApp Number"
                className="valueRT"
              />
            </div>
          </div>
        </div>

        {/* Email Input */}
        <div className="formNewsletter4RT">
          <div className="inputFieldRT">
            <div className="input4RT">
              <input
                type="email"
                placeholder="Your Email"
                className="valueRT"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
