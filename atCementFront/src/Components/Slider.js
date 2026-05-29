import React from "react";
import "./Slider.css";

import InfiniteCarousel from "react-leaf-carousel";

export default function Slider() {
  return (
    <div className="Slider">
      <div className="brand">
        <div className="Sliderdata">
        <span className="spanClass">
          <h2>
            <b>Brands We Stock</b>
          </h2>
        </span>
        <p className="spanClass">
          <b>We pick the very best so you can be assured of the quality.</b>
        </p>
        <p className="spanClass">
          <b>There can be no compromises when it comes to materials, ease of wear,
          and durability.</b>
        </p>
      </div>
      </div>
      <InfiniteCarousel
        breakpoints={[
          {
            breakpoint: 500,
            settings: {
              slidesToShow: 2,
              slidesToScroll: 2,
            },
          },
          {
            breakpoint: 768,
            settings: {
              slidesToShow: 3,
              slidesToScroll: 3,
            },
          },
        ]}
        showSides={true}
        sideSize={0.5}
        slidesToScroll={1}
        slidesToShow={4}
        scrollOnDevice={true}
        autoCycle={true}
        cycleInterval={1000}
      >
        <div>
          <img alt="Images" src={require("../Images/acc.jpg")} />
        </div>
        <div>
          <img alt="Images" src={require("../Images/ambuja.jpg")} />
        </div>
        <div>
          <img alt="Images" src={require("../Images/bharathi.jpg")} />
        </div>
        <div>
          <img alt="Images" src={require("../Images/birla.jpg")} />
        </div>
        <div>
          <img alt="Images" src={require("../Images/jsw.jpg")} />
        </div>
        <div>
          <img alt="Images" src={require("../Images/kcp.jpg")} />
        </div>
        <div>
          <img alt="Images" src={require("../Images/nagarjuna.jpg")} />
        </div>
        <div>
          <img alt="Images" src={require("../Images/ramco.jpg")} />
        </div>
        <div>
          <img alt="Images" src={require("../Images/ultratech.jpg")} />
        </div>
        <div>
          <img alt="Images" src={require("../Images/penna-cement.jpg")} />
        </div>
      </InfiniteCarousel>
    </div>
  );
}
