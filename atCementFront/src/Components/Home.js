import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Plus } from "lucide-react";
import { getAllProducts } from "../Services/product-service";
import Promotions from "./Promotions";
import Slider from "./Slider";
import archBright from "../Images/arch_bright.jpg";
import plantBright from "../Images/plant_bright.jpg";
import labTesting from "../Images/lab_testing.jpg";
import "./Home.css";

const HOTSPOTS = [
  {
    id: "opc53",
    num: "01",
    code: "OPC-53",
    zone: "Cantilever beams & slabs",
    title: "OPC Grade 53",
    standard: "IS 12269",
    strength: "53 MPa",
    rate: 435,
    note: "High early compressive strength for long-span structural casting and RCC columns.",
    x: "41%",
    y: "35%",
  },
  {
    id: "wmc",
    num: "02",
    code: "WMC",
    zone: "Exposed board-formed facade",
    title: "White Masonry Blend",
    standard: "IS 8042",
    strength: "40 MPa",
    rate: 760,
    note: "Uniform mineral finish for architectural soffits, precast panels, and terrazzo.",
    x: "57%",
    y: "24%",
  },
  {
    id: "ppc",
    num: "03",
    code: "PPC",
    zone: "Residential walls & footing",
    title: "PPC Pozzolana Blend",
    standard: "IS 1489",
    strength: "43+ MPa",
    rate: 365,
    note: "Low heat of hydration fly-ash blend resisting shrinkage cracks in mass pours.",
    x: "26%",
    y: "58%",
  },
  {
    id: "psc",
    num: "04",
    code: "PSC",
    zone: "Ground contact & retaining",
    title: "Portland Slag Cement",
    standard: "IS 455",
    strength: "48 MPa",
    rate: 390,
    note: "Slag-fortified density suited for moisture-exposed bases, basements, and coastal builds.",
    x: "68%",
    y: "72%",
  },
];

const TERMINALS = [
  { idx: "T-01", name: "Hyderabad Bulk Terminal", capacity: "3.5 MTPA", type: "Clinker & bag hub", window: "24h" },
  { idx: "T-02", name: "Vizag Coastal Grinding Unit", capacity: "2.0 MTPA", type: "Slag grinding unit", window: "24h" },
  { idx: "T-03", name: "Chennai Clinker Deposit", capacity: "1.5 MTPA", type: "Port cargo terminal", window: "36h" },
];

const QA_SPECS = [
  {
    num: "01",
    title: "Compression cylinder verification",
    desc: "Samples pulled at 3, 7, and 28 days before terminal release. Engineers can request batch certificates with every dispatch invoice.",
  },
  {
    num: "02",
    title: "Blaine fineness & setting control",
    desc: "Closed-loop grinding keeps particle distribution consistent across loads so pour setting times stay predictable on site.",
  },
  {
    num: "03",
    title: "Factory-sealed 50 kg bags",
    desc: "Moisture-barrier woven polypropylene bags move straight from mill chutes to flatbed trucks with zero yard aging.",
  },
];

const REVIEWS = [
  {
    quote:
      "We sourced UltraTech OPC 53 in bulk for our residential high-rise pour. Early compressive strength matched test cubes cleanly, and mill-direct pricing cut acquisition cost by 8%.",
    name: "Rajesh Kumar",
    role: "Lead Structural Engineer",
  },
  {
    quote:
      "Ambuja Kawach PPC arrived straight at our basement excavation site with intact moisture seals and on-schedule unloading. Clear invoicing and responsive dispatch team.",
    name: "Manoj Reddy",
    role: "Project Manager",
  },
  {
    quote:
      "Ordering through the portal keeps our villa projects moving without broker calls. UPI settlement and scheduled drops lined up with our concrete pouring calendar.",
    name: "Srinivas Rao",
    role: "Developer, SR Villas",
  },
];

const formatINR = (num) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(num);

export default function Home() {
  const navigate = useNavigate();
  const reelRef = useRef(null);
  const [activeSpotId, setActiveSpotId] = useState("opc53");
  const [calcGradeId, setCalcGradeId] = useState("opc53");
  const [bags, setBags] = useState(250);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getAllProducts("")
      .then((data) => {
        const list = Array.isArray(data?.content) ? data.content : [];
        setProducts(list);
      })
      .catch(() => setProducts([]));
  }, []);

  const activeSpot = useMemo(
    () => HOTSPOTS.find((h) => h.id === activeSpotId) || HOTSPOTS[0],
    [activeSpotId]
  );

  const calcGrade = useMemo(
    () => HOTSPOTS.find((h) => h.id === calcGradeId) || HOTSPOTS[0],
    [calcGradeId]
  );

  const estimate = useMemo(() => {
    const safeBags = Math.max(20, Math.min(2000, Number(bags) || 20));
    const tons = (safeBags * 50) / 1000;
    const subtotal = safeBags * calcGrade.rate;
    const discountPct = safeBags >= 500 ? 0.05 : safeBags >= 200 ? 0.02 : 0;
    const discount = Math.round(subtotal * discountPct);
    const total = subtotal - discount;
    return {
      safeBags,
      tons: tons.toFixed(1),
      trucks: Math.ceil(tons / 12),
      discount,
      discountPct: Math.round(discountPct * 100),
      total,
      freeDispatch: total >= 20000,
    };
  }, [bags, calcGrade]);

  const scrollReel = (dir) => {
    if (!reelRef.current) return;
    reelRef.current.scrollBy({ left: dir * 340, behavior: "smooth" });
  };

  return (
    <div className="poster-home">
      <Promotions />

      {/* Full-Width Poster Masthead (NO 2-column text/pic split) */}
      <section className="masthead">
        <div className="wrap">
          <div className="masthead__top">
            <h1 className="masthead__title">
              Structural cement, direct from the mill.
            </h1>
            <div className="masthead__cta-col">
              <p>
                Tap a structural zone below to inspect the matched BIS grade, or browse live terminal stock across ten authorized brands.
              </p>
              <div className="masthead__btns">
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => navigate("/products")}
                >
                  Open catalog
                  <ArrowRight size={16} strokeWidth={2} />
                </button>
                <a href="#ledger" className="btn-secondary">
                  Load calculator
                </a>
              </div>
            </div>
          </div>

          {/* Interactive Architectural Hotspot Stage */}
          <div className="hotspot-stage">
            <div className="hotspot-stage__media">
              <img
                src={archBright}
                alt="Cantilevered board-formed concrete structure with clickable structural grade pins"
              />

              {HOTSPOTS.map((spot) => {
                const isActive = spot.id === activeSpotId;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    className={`hotspot-pin ${isActive ? "is-active" : ""}`}
                    style={{ left: spot.x, top: spot.y }}
                    onClick={() => setActiveSpotId(spot.id)}
                    aria-pressed={isActive}
                    aria-label={`${spot.code} — ${spot.zone}`}
                  >
                    <span className="hotspot-pin__dot">
                      <Plus size={12} strokeWidth={2.6} />
                    </span>
                    <span className="hotspot-pin__label mono">
                      {spot.num} {spot.code}
                    </span>
                  </button>
                );
              })}

              <div className="hotspot-hint mono">
                Select pin 01–04 to inspect grade spec
              </div>
            </div>

            {/* Anchored Full-Width Grade Dock */}
            <div className="hotspot-dock">
              <div className="hotspot-dock__cell">
                <span className="mono dock-k">Selected zone</span>
                <span className="dock-v">{activeSpot.zone}</span>
              </div>
              <div className="hotspot-dock__cell">
                <span className="mono dock-k">{activeSpot.standard}</span>
                <span className="dock-v dock-v--lime">{activeSpot.title}</span>
              </div>
              <div className="hotspot-dock__cell">
                <span className="mono dock-k">28-day strength</span>
                <span className="mono dock-v">{activeSpot.strength}</span>
              </div>
              <div className="hotspot-dock__cell">
                <span className="mono dock-k">Indicative rate</span>
                <span className="mono dock-v">₹{activeSpot.rate} / 50 kg</span>
              </div>
              <button
                type="button"
                className="hotspot-dock__go"
                onClick={() => navigate("/products")}
              >
                <span>Shop {activeSpot.code}</span>
                <ArrowUpRight size={16} strokeWidth={2} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Horizontal Live Catalog Reel on Matte Gunmetal */}
      <section className="reel-section">
        <div className="wrap reel-head">
          <div>
            <span className="spec-tag spec-tag--dark-emerald mono">Live inventory · {products.length || 0} SKUs</span>
            <h2>Mill catalog reel</h2>
          </div>
          <div className="reel-controls">
            <button
              type="button"
              className="reel-btn"
              onClick={() => scrollReel(-1)}
              aria-label="Scroll catalog left"
            >
              <ArrowLeft size={16} strokeWidth={1.8} />
            </button>
            <button
              type="button"
              className="reel-btn"
              onClick={() => scrollReel(1)}
              aria-label="Scroll catalog right"
            >
              <ArrowRight size={16} strokeWidth={1.8} />
            </button>
            <Link to="/products" className="btn-secondary-dark">
              View all
            </Link>
          </div>
        </div>

        <div className="reel-track" ref={reelRef}>
          {products.map((item, idx) => {
            const imageSrc = item.image
              ? item.image.startsWith("http")
                ? item.image
                : `/images/${item.image}`
              : "/images/plant_bright.jpg";
            return (
              <article
                key={item.id}
                className="reel-card"
                role="button"
                tabIndex={0}
                onClick={() => navigate(`/products/${item.id}`)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    navigate(`/products/${item.id}`);
                  }
                }}
              >
                <div className="reel-card__top mono">
                  <span>SKU-{String(idx + 1).padStart(2, "0")}</span>
                  <span className="reel-card__cat">{item.categoryName || "Cement"}</span>
                </div>
                <div className="reel-card__media">
                  <img src={imageSrc} alt={item.name} loading="lazy" />
                </div>
                <div className="reel-card__foot">
                  <h3>{item.name}</h3>
                  <div className="reel-card__price-row">
                    <span className="mono reel-card__price">₹{item.price}</span>
                    <span className="mono reel-card__unit">/ 50 kg bag</span>
                    <span className="reel-card__go">
                      <ArrowUpRight size={15} strokeWidth={2.2} />
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Full-Width Horizontal Blueprint Load Calculator Ledger */}
      <section id="ledger" className="ledger-section">
        <div className="wrap">
          <div className="ledger-head">
            <h2>Bulk load & tonnage calculator</h2>
            <span className="mono ledger-head__meta">Tier discounts at 200 (2%) & 500 (5%) bags</span>
          </div>

          <div className="ledger-grid">
            {/* Row 1: Grade switcher bar */}
            <div className="ledger-grades" role="tablist" aria-label="Select cement grade">
              {HOTSPOTS.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  role="tab"
                  aria-selected={calcGradeId === g.id}
                  className={`ledger-tab ${calcGradeId === g.id ? "is-active" : ""}`}
                  onClick={() => setCalcGradeId(g.id)}
                >
                  <span className="mono ledger-tab__code">{g.code}</span>
                  <span className="ledger-tab__name">{g.title}</span>
                  <span className="mono ledger-tab__rate">₹{g.rate}</span>
                </button>
              ))}
            </div>

            {/* Row 2: Slider input rail */}
            <div className="ledger-slider-row">
              <div className="ledger-slider-label">
                <span className="mono">Quantity slider</span>
                <strong className="mono">{estimate.safeBags} bags</strong>
              </div>
              <input
                type="range"
                min="20"
                max="2000"
                step="10"
                value={bags}
                aria-label="Number of 50 kg cement bags"
                className="lime-slider"
                onChange={(e) => setBags(Number(e.target.value))}
              />
              <div className="ledger-dispatch-pill">
                <span className={`spec-tag ${estimate.freeDispatch ? "spec-tag--lime" : ""}`}>
                  {estimate.freeDispatch ? (
                    <>
                      <Check size={12} strokeWidth={2.5} />
                      Free freight
                    </>
                  ) : (
                    "Below ₹20,000 threshold"
                  )}
                </span>
              </div>
            </div>

            {/* Row 3: 4 giant readout cells */}
            <div className="ledger-outputs">
              <div className="ledger-out">
                <span className="mono ledger-out__k">Total weight</span>
                <span className="mono ledger-out__v">{estimate.tons} MT</span>
              </div>
              <div className="ledger-out">
                <span className="mono ledger-out__k">Estimated trucks</span>
                <span className="mono ledger-out__v">{estimate.trucks} load{estimate.trucks > 1 ? "s" : ""}</span>
              </div>
              <div className="ledger-out">
                <span className="mono ledger-out__k">Volume discount</span>
                <span className="mono ledger-out__v">
                  {estimate.discountPct > 0 ? `−${formatINR(estimate.discount)}` : "₹0"}
                </span>
              </div>
              <div className="ledger-out ledger-out--total">
                <span className="mono ledger-out__k">Estimated ex-mill total</span>
                <span className="mono ledger-out__v">{formatINR(estimate.total)}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Bleed Panoramic Terminal Strip */}
      <section className="panorama-section">
        <img
          src={plantBright}
          alt="Concrete silos, quarry steps, and dispatch lanes at our regional cement grinding terminal"
          className="panorama-img"
        />
        <div className="panorama-scrim" aria-hidden="true" />
        <div className="wrap panorama-overlay">
          <div className="panorama-title">
            <span className="spec-tag spec-tag--lime mono">Dispatch network</span>
            <h2>7.0 MTPA across three terminals</h2>
          </div>

          <div className="terminal-rail">
            {TERMINALS.map((t) => (
              <div className="terminal-cell" key={t.idx}>
                <div className="terminal-cell__top mono">
                  <span>{t.idx}</span>
                  <span className="terminal-cell__win">{t.window} dispatch</span>
                </div>
                <h3>{t.name}</h3>
                <div className="terminal-cell__bot">
                  <span>{t.type}</span>
                  <span className="mono">{t.capacity}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Horizontal Lab Testing Strip + Ruled 3-Column Ledger */}
      <section className="qa-section">
        <div className="wrap">
          <div className="qa-banner">
            <img
              src={labTesting}
              alt="Concrete compression cylinders, steel press frame, Portland cement scoop and trowel"
            />
          </div>

          <div className="qa-grid">
            {QA_SPECS.map((s) => (
              <div className="qa-cell" key={s.num}>
                <span className="mono qa-cell__num">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Authorized Mill Brands Grid */}
      <Slider />

      {/* Horizontal Editorial Quotes Strip */}
      <section className="quotes-section">
        <div className="wrap">
          <div className="ledger-head">
            <h2>Field notes from active builds</h2>
            <span className="mono ledger-head__meta">Verified deliveries</span>
          </div>

          <div className="quotes-strip">
            {REVIEWS.map((r, i) => (
              <blockquote className="quote-col" key={r.name}>
                <span className="mono quote-col__idx">0{i + 1}</span>
                <p>“{r.quote}”</p>
                <footer>
                  <strong>{r.name}</strong>
                  <span>{r.role}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Electric Acid-Lime Closing Masthead Band */}
      <section className="lime-close">
        <div className="wrap lime-close__inner">
          <h2>Schedule your next mill dispatch.</h2>
          <div className="lime-close__actions">
            <Link to="/products" className="btn-dark">
              Enter live catalog
              <ArrowRight size={16} strokeWidth={2} />
            </Link>
            <Link to="/contact" className="lime-close__link">
              Talk to dispatch desk
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
