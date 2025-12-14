import React from "react";
import { Link } from "react-router-dom";
import "./eventNews.css";

import eventEN from "./event.png";
import newsEN from "./news.png";

const EventNews = () => {
  return (
    <div className="eventNewsParentEN">
      <b className="eventNewsEN">Event - News</b>

      <div className="frameParentEN">
        {/* ================= EVENT SECTION ================= */}
        <div className="eventParentEN">
          <b className="eventEN">EVENT</b>

          <div className="lineEN" />
          <div className="line2EN" />
          <div className="line3EN" />

          {/* DATE BOXES */}
          <div className="frameChildEN">
            <b className="dec20253EN">
              <span className="dec2025TxtContainerEN">
                <span>12 DEC<br /></span>
                <span className="spanEN">2025</span>
              </span>
            </b>
          </div>

          <div className="dec2025WrapperEN">
            <b className="dec2025EN">
              <span className="dec2025TxtContainerEN">
                <span>13 DEC<br /></span>
                <span className="spanEN">2025</span>
              </span>
            </b>
          </div>

          <div className="dec2025ContainerEN">
            <b className="dec2025EN">
              <span className="dec2025TxtContainerEN">
                <span>14 DEC<br /></span>
                <span className="spanEN">2025</span>
              </span>
            </b>
          </div>

          {/* EVENT TITLES */}
          <b className="seminarCyberSecurityEN">Seminar Cyber Security</b>
          <b className="sguInternalLeagueEN">SGU Internal League</b>
          <b className="onicMeetEN">ONIC Meet &amp; Greet</b>

          {/* VIEW MORE EVENT */}
          <Link to="/Event" className="viewMoreEN">
            View More
          </Link>

          {/* SAVE BUTTONS */}
          <div className="themeButtonEN"><div className="buttonEN">SAVE</div></div>
          <div className="themeButton3EN"><div className="buttonEN">SAVE</div></div>
          <div className="themeButton4EN"><div className="buttonEN">SAVE</div></div>
        </div>

        {/* ================= NEWS SECTION ================= */}
        <div className="rown81ParentEN">
          <img className="rown81EN" alt="" src={newsEN} />
          <b className="newsEN">NEWS</b>

          <div className="line4EN" />
          <div className="line5EN" />
          <div className="line6EN" />

          <b className="sguEstablishesCooperationEN">
            SGU establishes cooperation with the Badan Siber Sandi Negara (BSSN)
          </b>
          <b className="november2025EN">07 November 2025</b>

          <b className="rootcon19HackingEN">
            ROOTCON 19: Hacking, Learning, and Networking Across Borders
          </b>
          <b className="november20252EN">06 November 2025</b>

          <b className="sguContributesAtEN">
            SGU Contributes at APNIC 60: Academic Innovation for Global Cyber Resilience
          </b>
          <b className="november20253EN">05 November 2025</b>

          {/* VIEW MORE NEWS */}
          <Link to="/News" className="viewMore2EN">
            View More
          </Link>
        </div>

        <img className="rown71EN" alt="" src={eventEN} />
      </div>
    </div>
  );
};

export default EventNews;
