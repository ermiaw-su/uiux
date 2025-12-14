import React from "react";
import "./reels.css";

import r1 from "./image 60.png";
import r2 from "./image 61.png";
import r3 from "./image 62.png";

const Reels = () => {
  return (
    <div className="sguReelsParent">
      <b className="sguReels">SGU REELS</b>

      <b className="exploreSwissGerman">
        Explore Swiss German University's reels for the latest updates and news.
      </b>

      <div className="frameParentRE">
        {/* REEL 1 */}
        <div className="image60ParentRE">
          <a
            href="https://www.instagram.com/reel/DSJZ6TUiifQ/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA=="
            target="_blank"
            rel="noopener noreferrer"
          >
            <img className="image60IconRE" src={r1} alt="SGU Reel 1" />
          </a>

          <b className="sguInApresiasi">
            SGU in Apresiasi Kreasi Gemilang
            <br />
            2025
          </b>
        </div>

        {/* REEL 2 */}
        <div className="image61ParentRE">
          <a
            href="https://www.instagram.com/reel/DR4IKdyj3Du/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA=="
            target="_blank"
            rel="noopener noreferrer"
          >
            <img className="image61IconRE" src={r2} alt="SGU Reel 2" />
          </a>

          <b className="sguInApresiasi">
            SGU Executive Leadership Development
          </b>
        </div>

        {/* REEL 3 */}
        <div className="image62ParentRE">
          <a
            href="https://www.instagram.com/reel/DRjtvGRESDT/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA=="
            target="_blank"
            rel="noopener noreferrer"
          >
            <img className="image61IconRE" src={r3} alt="SGU Reel 3" />
          </a>

          <b className="sguInApresiasi">
            School Visit To SMA Bunda Hati Kudus Jakarta
          </b>
        </div>
      </div>
    </div>
  );
};

export default Reels;
