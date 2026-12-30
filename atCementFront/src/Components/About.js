import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import powderPhoto from "../Images/aboutcement.jpg";
import mortarPhoto from "../Images/aboutcement1.jpg";
import millOps from "../Images/mill_operations.jpg";
import "./About.css";

const PILLARS = [
  {
    index: "01",
    title: "Authorized mill sourcing",
    body: "Every bag comes directly from certified manufacturing lines with verified BIS standards across OPC 53, PPC, slag, and white masonry grades.",
  },
  {
    index: "02",
    title: "27+ years of operations",
    body: "Led by Mr. Koteswara Rao, our supply desk brings over two decades of grade selection, batch logistics, and site scheduling expertise.",
  },
  {
    index: "03",
    title: "Direct contractor supply",
    body: "From independent residential builders to multi-tower developers, we remove broker markups and deliver sealed stock on a predictable schedule.",
  },
];

export default function About() {
  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="wrap about-hero__inner">
          <div className="about-hero__copy">
            <span className="spec-tag spec-tag--accent">Operations & heritage</span>
            <h1>Built on material consistency and direct supply</h1>
            <p>
              AT Cements connects construction sites directly with authorized cement mills across South India, combining transparent wholesale rates with dependable regional terminal dispatch.
            </p>
            <div className="about-hero__stats">
              <div>
                <span className="mono">27+</span>
                <span>Years in supply</span>
              </div>
              <div>
                <span className="mono">7.0 MTPA</span>
                <span>Network capacity</span>
              </div>
              <div>
                <span className="mono">10 mills</span>
                <span>Stocked brands</span>
              </div>
            </div>
          </div>
          <div className="about-hero__media">
            <img src={powderPhoto} alt="Fine grey Portland cement powder held in hands" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="pillars-grid">
            {PILLARS.map((item) => (
              <div className="pillar-card" key={item.index}>
                <span className="mono pillar-card__idx">{item.index}</span>
                <h2>{item.title}</h2>
                <p>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--deep">
        <div className="wrap about-split">
          <div className="about-split__media">
            <img src={mortarPhoto} alt="Freshly mixed grey cement mortar on steel trowel" />
          </div>
          <div className="about-split__media">
            <img src={millOps} alt="Cement grinding plant and bulk tanker truck" />
          </div>
        </div>

        <div className="wrap about-quote">
          <blockquote>
            <p>
              Our commitment is straightforward: supply verified cement grades directly from the mill, keep packaging sealed, and deliver when the concrete crew is ready.
            </p>
            <footer>Mr. Koteswara Rao — Head of Operations</footer>
          </blockquote>

          <Link to="/products" className="btn-primary">
            Explore catalog
            <ArrowRight size={16} strokeWidth={1.6} />
          </Link>
        </div>
      </section>
    </div>
  );
}
