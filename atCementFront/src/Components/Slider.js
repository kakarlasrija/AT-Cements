import React from "react";
import "./Slider.css";

const brandsList = [
  { name: "UltraTech", img: "ultratech.jpg" },
  { name: "Ambuja", img: "ambuja.jpg" },
  { name: "ACC", img: "acc.jpg" },
  { name: "Ramco", img: "ramco.jpg" },
  { name: "Birla", img: "birla.jpg" },
  { name: "JSW", img: "jsw.jpg" },
  { name: "Bharathi", img: "bharathi.jpg" },
  { name: "KCP", img: "kcp.jpg" },
  { name: "Nagarjuna", img: "nagarjuna.jpg" },
  { name: "Penna", img: "penna-cement.jpg" },
];

export default function Slider() {
  return (
    <section className="brands-band" aria-label="Stocked cement brands">
      <div className="wrap">
        <div className="brands-band__header">
          <h2 className="brands-band__title">Stocked mill brands</h2>
          <p className="brands-band__meta mono">10 authorized manufacturers</p>
        </div>

        <div className="brands-grid">
          {brandsList.map((brand) => (
            <div className="brand-tile" key={brand.name}>
              <img
                src={require(`../Images/${brand.img}`)}
                alt={`${brand.name} cement`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
