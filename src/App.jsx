import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import NavBar from './components/navBar/navBar';
import Banner from './components/banner/banner';
import GlobalRecognition from './components/globalRecognition/globalRecognition';
import RectorGreetings from './components/rectorGreetings/rectorGreetings';
import Faculties from './components/faculties/faculties';
import EventNews from './components/eventNews/eventNews';
import Alumni from './components/alumni/alumni';
import Scholarship from './components/scholarship/scholarship';
import Partner from './components/partner/partner';
import Reels from './components/reels/reels';
import Location from './components/location/location';
import Footer from './components/footer/footer';

//FEIT PAGE
import FEIT_Find from './components/FEIT_Find/FEIT_Find';
import FEIT_List from './components/FEIT_List/FEIT_List';

//FBC PAGE
import FBC_Find from './components/FBC_Find/FBC_Find';
import FBC_List from './components/FBC_List/FBC_List';

//FLST PAGE
import FLST_Find from './components/FLST_Find/FLST_Find';
import FLST_List from './components/FLST_List/FLST_List';

//EVENT PAGE
import Event_Find from './components/event_find/event_find';
import Event_List from './components/event_list/event_list';

//NEWS PAGE
import News from './components/news/News';

//APARTMENT PAGE
import Apartment from './components/apartment/Apartment';

//CyberSecurity PAGE
import Cyber_Desc from './components/Cyber_Desc/Cyber_Desc';
import Cyber_Career from './components/Cyber_Career/Cyber_Career';
import Cyber_Partner from './components/Cyber_Partner/Cyber_Partner';
import WhySGU from './components/whySGU/whySGU';
import Lecturer_IT from './components/lecturer_IT/lecturer_IT';

//Techno PAGE
import Techno_Desc from './components/Techno_Desc/Techno_Desc';
import Techno_Career from './components/Techno_Career/Techno_Career';

//AI PAGE
import AI_Desc from './components/AI_Desc/AI_Desc';
import AI_Career from './components/AI_Career/AI_Career';

//IE PAGE
import IE_Desc from './components/IE_Desc/IE_Desc';
import IE_Career from './components/IE_Career/IE_Career';
import Lecturer_IE from './components/leacturer_IE/Lecturer_IE';

//HEV PAGE
import Lecturer_HEV from './components/lecturer_HEV/Lecturer_HEV';

//MT PAGE
import MT_Desc from './components/MT_Desc/MT_Desc';

//BM PAGE
import Lecturer_BM from './components/Lecturer_BM/Lecturer_BM';
import BM_Desc from './components/BM_Desc/BM_Desc';
import BM_Career from './components/BM_Career/BM_Career';

//GSC PAGE
import Lecturer_GSC from './components/Lecturer_GSC/Lecturer_GSC';
import GSC_Desc from './components/GSC_Desc/GSC_Desc';
import GSC_Career from './components/GSC_Career/GSC_Career';

//HTM PAGE
import Lecturer_HTM from './components/Lecturer_HTM/Lecturer_HTM';
import HTM_Desc from './components/HTM_Desc/HTM_Desc';
import HTM_Career from './components/HTM_Career/HTM_Career';

//ICB PAGE
import ICB_Desc from './components/ICB_Desc/ICB_Desc';
import ICB_Career from './components/ICB_Career/ICB_Career';

//FT PAGE
import Lecturer_FT from './components/Lecturer_FT/Lecturer_FT';
import FT_Desc from './components/FT_Desc/FT_Desc';
import FT_Career from './components/FT_Career/FT_Career';

//Pharmacy PAGE
import PH_Desc from './components/PH_Decs/PH_Decs';
import PH_Career from './components/PH_Career/PH_Career';
import Lecturer_PH from './components/Lecturer_Pharmacy/Lecturer_Pharmacy';

//Scholarship Details
import Scholar from './components/Scholar/Scholar';

//Restaurant
import Restaurant from './components/Restaurant/Restaurant';

//Transportation
import Transportation from './components/Transportation/Transportation';

//Register
import Register from './components/Register/Register';

//Alumni
import MoreAlumni from './components/moreAlumni/MoreAlumni';

const App = () => {
  return (
    <Router>
      <div>
        <Routes>
          {/* Landing Page */}
          <Route
            path="/"
            element={
              <>
                <NavBar />
                <Banner />
                <GlobalRecognition />
                <RectorGreetings />
                <Faculties />
                <EventNews />
                <Alumni />
                <Scholarship />
                <Partner />
                <Reels />
                <Location />
                <Footer />
              </>
            }
          />

          {/* More Alumni */}
          <Route
            path="/MoreAlumni"
            element={
              <>
                <NavBar />
                <Banner />
                <MoreAlumni />
                <Footer />
              </>
            }
          />

          {/* Program */}
          <Route
            path="/Program"
            element={
              <>
                <NavBar />
                <Banner />
                <Faculties />
                <Footer />
              </>
            }
          />

          {/* Register */}
          <Route
            path="/Register"
            element={
              <>
                <NavBar />
                <Banner />
                <Register />
                <Footer />
              </>
            }
          />

          {/* Calendar */}


          {/* FEIT PAGE */}
          <Route
            path="/FEIT"
            element={
              <>
                <NavBar />
                <Banner />
                <FEIT_Find />
                <FEIT_List />
                <Footer />
              </>
            }
          />

          {/* FBC PAGE */}
          <Route
            path="/FBC"
            element={
              <>
                <NavBar />
                <Banner />
                <FBC_Find />
                <FBC_List />
                <Footer />
              </>
            }
          />

          {/* FLST PAGE */}
          <Route
            path="/FLST"
            element={
              <>
                <NavBar />
                <Banner />
                <FLST_Find />
                <FLST_List />
                <Footer />
              </>
            }
          />

          {/* EVENT PAGE */}
          <Route
            path="/Event"
            element={
              <>
                <NavBar />
                <Banner />
                <Event_Find />
                <Event_List />
                <Footer />
              </>
            }
          />

          {/* NEWS PAGE */}
          <Route
            path="/News"
            element={
              <>
                <NavBar />
                <Banner />
                <News />
                <Footer />
              </>
            }
          />

          {/* APARTMENT PAGE */}
          <Route
            path="/Apartment"
            element={
              <>
                <NavBar />
                <Banner />
                <Apartment />
                <Footer />
              </>
            }
          />

          {/* CYBERSECURITY PAGE */}
          <Route
            path="/Cyber"
            element={
              <>
                <NavBar />
                <Banner />
                <Cyber_Desc />
                <Cyber_Career />
                <Cyber_Partner />
                <WhySGU />
                <Lecturer_IT />
                <Footer />
              </>
            }
          />

          {/* Techno PAGE */}
          <Route
            path="/Techno"
            element={
              <>
                <NavBar />
                <Banner />
                <Techno_Desc />
                <Techno_Career/>
                <Cyber_Partner />
                <WhySGU />
                <Lecturer_IT />
                <Footer />
              </>
            }
          />

          {/* AI PAGE */}
          <Route
            path="/AI"
            element={
              <>
                <NavBar />
                <Banner />
                <AI_Desc />
                <AI_Career/>
                <Cyber_Partner />
                <WhySGU />
                <Lecturer_IT />
                <Footer />
              </>
            }
          />

          {/* IE PAGE */}
          <Route
            path="/IE"
            element={
              <>
                <NavBar />
                <Banner />
                <IE_Desc />
                <IE_Career/>
                <Cyber_Partner />
                <WhySGU />
                <Lecturer_IE />
                <Footer />
              </>
            }
          />

          {/* HEV PAGE */}
          <Route
            path="/HEV"
            element={
              <>
                <NavBar />
                <Banner />
                <IE_Desc />
                <IE_Career/>
                <Cyber_Partner />
                <WhySGU />
                <Lecturer_HEV />
                <Footer />
              </>
            }
          />

          {/* MT PAGE */}
          <Route
            path="/MT"
            element={
              <>
                <NavBar />
                <Banner />
                <MT_Desc />
                <IE_Career/>
                <Cyber_Partner />
                <WhySGU />
                <Lecturer_HEV />
                <Footer />
              </>
            }
          />

          {/* FT PAGE */}
          <Route
            path="/FT"
            element={
              <>
                <NavBar />
                <Banner />
                <FT_Desc />
                <FT_Career/>
                <Cyber_Partner />
                <WhySGU />
                <Lecturer_FT />
                <Footer />
              </>
            }
          />

          {/* Pharmacy PAGE */}
          <Route
            path="/PH"
            element={
              <>
                <NavBar />
                <Banner />
                <PH_Desc />
                <PH_Career/>
                <Cyber_Partner />
                <WhySGU />
                <Lecturer_PH />
                <Footer />
              </>
            }
          />

          {/* BM PAGE */}
          <Route
            path="/BM"
            element={
              <>
                <NavBar />
                <Banner />
                <BM_Desc />
                <BM_Career/>
                <Cyber_Partner />
                <WhySGU />
                <Lecturer_BM />
                <Footer />
              </>
            }
          />

          {/* GSC PAGE */}
          <Route
            path="/GSC"
            element={
              <>
                <NavBar />
                <Banner />
                <GSC_Desc />
                <GSC_Career/>
                <Cyber_Partner />
                <WhySGU />
                <Lecturer_GSC />
                <Footer />
              </>
            }
          />

          {/* HTM PAGE */}
          <Route
            path="/HTM"
            element={
              <>
                <NavBar />
                <Banner />
                <HTM_Desc />
                <HTM_Career/>
                <Cyber_Partner />
                <WhySGU />
                <Lecturer_HTM />
                <Footer />
              </>
            }
          />

          {/* ICB PAGE */}
          <Route
            path="/ICB"
            element={
              <>
                <NavBar />
                <Banner />
                <ICB_Desc />
                <ICB_Career/>
                <Cyber_Partner />
                <WhySGU />
                <Lecturer_HTM />
                <Footer />
              </>
            }
          />

          {/* Scholarship Details */}
          <Route
            path="/Scholar"
            element={
              <>
                <NavBar />
                <Banner />
                <Scholar />
                <Footer />
              </>
            }
          />

          {/* Restaurant */}
          <Route
            path="/Restaurant"
            element={
              <>
                <NavBar />
                <Banner />
                <Restaurant />
                <Footer />
              </>
            }
          />

          {/* Transportation */}
          <Route
            path="/Transportation"
            element={
              <>
                <NavBar />
                <Banner />
                <Transportation />
                <Footer />
              </>
            }
          />
        </Routes>
      </div>
    </Router>
  );
};

export default App;