import React from "react";
import "./Restaurant.css";

import location from "./location.png";
import money from "./LIT 2.png";
import pasarDelapan from "./image 77 (1).png";
import UBM from "./image 77.png";
import prominenceCanteen from "./image 82.png";
import familyMart from "./image 83.png";
import ikea from "./image 84.png";
import mcd from "./image 87.png";

const Restaurant = () => {
  return (
    <div className="restaurantParentRT">
      <b className="restaurantRT">Restaurant</b>

      <div className="frameParentRT">
        {/* CARD 1 */}
        <div className="image77ParentRT">
          <img className="image77IconRT" alt="" src={pasarDelapan} />
          <img className="locationIconRT" alt="" src={location} />
          <img className="moneyIconRT" alt="" src={money} />
          <i className="rp20kRT">Rp. 20k - 70k</i>
          <i className="jlAlamUtamaRT">Jl. Alam Utama</i>

          <div className="pasarDelapanWrapperRT">
            <i className="pasarDelapanRT">Pasar Delapan</i>
          </div>

          <a
            className="contentRT"
            href="https://www.google.com/maps/search/Pasar+Delapan+Alam+Sutera"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="stateLayerRT">
              <div className="labelRT">View More</div>
            </div>
          </a>
        </div>

        {/* CARD 2 */}
        <div className="image77GroupRT">
          <img className="image83IconRT" alt="" src={familyMart} />
          <img className="locationIconRT" alt="" src={location} />
          <img className="moneyIconRT" alt="" src={money} />
          <i className="rp20kRT">Rp. 15k - 20k</i>
          <i className="jlAlamUtamaRT">SGU</i>

          <div className="pasarDelapanWrapperRT">
            <i className="pasarDelapanRT">Family Mart (Prominence)</i>
          </div>

          <a
            className="contentRT"
            href="https://www.google.com/maps/search/Family+Mart+Prominence+Alam+Sutera"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="stateLayerRT">
              <div className="labelRT">View More</div>
            </div>
          </a>
        </div>

        {/* CARD 3 */}
        <div className="image77ContainerRT">
          <img className="image77Icon2RT" alt="" src={UBM} />
          <img className="locationIconRT" alt="" src={location} />
          <img className="moneyIconRT" alt="" src={money} />
          <i className="rp20kRT">Rp. 15k - 30k</i>
          <i className="jlJalurSuteraRT">Jl. Jalur Sutera</i>

          <div className="pasarDelapanWrapperRT">
            <i className="pasarDelapanRT">UBM Cafeteria</i>
          </div>

          <a
            className="contentRT"
            href="https://www.google.com/maps/search/UBM+Cafeteria+Alam+Sutera"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="stateLayerRT">
              <div className="labelRT">View More</div>
            </div>
          </a>
        </div>

        {/* CARD 4 */}
        <div className="image82ParentRT">
          <img className="image82IconRT" alt="" src={prominenceCanteen} />
          <img className="locationIconRT" alt="" src={location} />
          <img className="moneyIconRT" alt="" src={money} />
          <i className="rp20kRT">Rp. 15k - 35k</i>
          <i className="jlAlamUtamaRT">SGU</i>

          <div className="pasarDelapanWrapperRT">
            <i className="pasarDelapanRT">Prominence Canteen</i>
          </div>

          <a
            className="contentRT"
            href="https://www.google.com/maps/search/Prominence+Canteen+Alam+Sutera"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="stateLayerRT">
              <div className="labelRT">View More</div>
            </div>
          </a>
        </div>

        {/* CARD 5 */}
        <div className="image84ParentRT">
          <img className="image84IconRT" alt="" src={ikea} />
          <img className="locationIconRT" alt="" src={location} />
          <img className="moneyIconRT" alt="" src={money} />
          <i className="rp30kRT">Rp. 30k - 80k</i>
          <i className="jlNeanSabaRT">Jl. Nean Saba</i>

          <div className="pasarDelapanWrapperRT">
            <i className="pasarDelapanRT">IKEA Canteen</i>
          </div>

          <a
            className="contentRT"
            href="https://www.google.com/maps/search/IKEA+Alam+Sutera"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="stateLayerRT">
              <div className="labelRT">View More</div>
            </div>
          </a>
        </div>

        {/* CARD 6 */}
        <div className="image87ParentRT">
          <img className="image87IconRT" alt="" src={mcd} />
          <img className="locationIconRT" alt="" src={location} />
          <img className="moneyIconRT" alt="" src={money} />
          <i className="rp20kRT">Rp. 20k - 30k</i>
          <i className="jlAlamSuteraRT">Jl. Alam Sutera Boulevard</i>

          <div className="pasarDelapanWrapperRT">
            <i className="pasarDelapanRT">McDonald Alam Sutera</i>
          </div>

          <a
            className="contentRT"
            href="https://www.google.com/maps/search/McDonald+Alam+Sutera"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="stateLayerRT">
              <div className="labelRT">View More</div>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Restaurant;
