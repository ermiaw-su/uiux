import React from "react";
import "./event_list.css";

import logo3 from "./2025-11-06-Indodax Goes to Campus 2025 (2) 1.png";
import event2 from "./image 77 (1).png";
import event3 from "./image 77.png";
import event4 from "./image 82.png";
import event5 from "./image 83.png";
import event6 from "./image 84.png";
import event7 from "./image 87.png";

import logo1 from "./LIT 2.png";
import logo2 from "./LIT 3.png";

const Event_List = () => {
  return (
    <div className="frameParentEvent">
      {/* CARD 1 */}
      <div className="image77ParentEvent">
        <img className="image77IconEvent" alt="" src={event2}/>
        <img className="indodaxGoesToCampus20252Event" alt="" src={logo3} />
        <img className="lit2IconEvent" alt="" src={logo1}/>
        <img className="lit3IconEvent" alt="" src={logo2}/>
        <i className="december2025Event">13 December 2025</i>
        <i className="wibEvent">09:15 - 12:00 WIB</i>
        <i className="sguRoom313Event">SGU, Room 313</i>

        <div className="buildingFutureReadySkillsFWrapperEvent">
          <i className="buildingFutureReadySkillsEvent">
            Building Future-Ready Skills for a <br />
            Global Workplace!
          </i>
        </div>
      </div>

      {/* CARD 2 */}
      <div className="image77GroupEvent">
        <div className="image77Event" />
        <img className="image77IconEvent" alt="" src={event5}/>
        <img className="indodaxGoesToCampus20252Event" alt="" src={logo3} />
        <img className="lit2IconEvent" alt="" src={logo1}/>
        <img className="lit3IconEvent" alt="" src={logo2}/>
        <i className="december2025Event">21 August 2025</i>
        <i className="wibEvent">15:30 - 17:00 WIB</i>
        <i className="sguRoom313Event">SGU, Room 313</i>

        <div className="buildingFutureReadySkillsFWrapperEvent">
          <i className="discoverHowArtificialEvent">
            Discover how Artificial Intelligence is <br />
            shaping the future of mental health
          </i>
        </div>

        <img className="image83IconEvent" alt="" />
      </div>

      {/* CARD 3 */}
      <div className="image77ContainerEvent">
        <img className="image77Icon2Event" alt="" src={event3}/>
        <img className="indodaxGoesToCampus20252Event" alt="" src={logo3} />
        <img className="lit2IconEvent" alt="" src={logo1}/>
        <img className="lit3IconEvent" alt="" src={logo2}/>
        <i className="december2025Event">25 November 2025</i>
        <i className="wibEvent">19:00 - 21:00 WIB</i>
        <i className="sguRoom313Event">SGU, Room 313</i>

        <div className="buildingFutureReadySkillsFWrapperEvent">
          <i className="buildingFutureReadySkillsEvent">
            Launching Program S2 <br />
            Manajemen Transformasi Digital
          </i>
        </div>
      </div>

      {/* CARD 4 */}
      <div className="indodaxGoesToCampus20252ParentEvent">
        <img className="image77IconEvent" alt="" src={event2}/>
        <img className="indodaxGoesToCampus20252Event" alt="" src={logo3} />
        <img className="lit2IconEvent" alt="" src={logo1}/>
        <img className="lit3IconEvent" alt="" src={logo2}/>
        <i className="december2025Event">25 October 2025</i>
        <i className="wibEvent">07:00 - 12:00 WIB</i>
        <i className="sguRoom313Event">SGU, Room 313</i>

        <div className="buildingFutureReadySkillsFWrapperEvent">
          <i className="internshipsAndDoubleEvent">
            Internships and Double <br />
            Degree Experiences!
          </i>
        </div>

        <img className="image82IconEvent" alt="" />
      </div>

      {/* CARD 5 */}
      <div className="indodaxGoesToCampus20252GroupEvent">
        <img className="image77IconEvent" alt="" src={event6}/>
        <img className="indodaxGoesToCampus20252Event" alt="" src={logo3} />
        <img className="lit2IconEvent" alt="" src={logo1}/>
        <img className="lit3IconEvent" alt="" src={logo2}/>
        <i className="july2025Event">19 July 2025</i>
        <i className="wib5Event">09:15 - 11:30 WIB</i>
        <i className="sguRoom3135Event">SGU, Room 313</i>

        <div className="futureJobsAndRolesDrivenBWrapperEvent">
          <i className="futureJobsAndEvent">
            Future Jobs And Roles Driven By AI
          </i>
        </div>

        <img className="image84IconEvent" alt="" />
      </div>

      {/* CARD 6 */}
      <div className="indodaxGoesToCampus20252ContainerEvent">
        <img className="image77IconEvent" alt="" src={event7}/>
        <img className="indodaxGoesToCampus20252Event" alt="" src={logo3} />
        <img className="lit2IconEvent" alt="" src={logo1}/>
        <img className="lit3IconEvent" alt="" src={logo2}/>
        <i className="december2025Event">10 December 2025</i>
        <i className="wibEvent">09:15 - 12:00 WIB</i>
        <i className="sguRoom313Event">SGU, Room 313</i>

        <div className="buildingFutureReadySkillsFWrapperEvent">
          <i className="buildingCrisisProofEvent">
            Building Crisis Proof Business <br />
            Model In A Volatile World
          </i>
        </div>

        <img className="image87IconEvent" alt="" />
      </div>
    </div>
  );
};

export default Event_List;
