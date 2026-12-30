import React from "react";

export default function Promotions() {
  return (
    <div
      style={{
        backgroundColor: "var(--lime)",
        color: "var(--lime-ink)",
        borderBottom: "1px solid var(--rule)",
        minHeight: "36px",
        display: "flex",
        alignItems: "center",
      }}
    >
      <div
        className="wrap mono"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "16px",
          paddingTop: "8px",
          paddingBottom: "8px",
          fontSize: "12px",
          fontWeight: 500,
          flexWrap: "wrap",
        }}
      >
        <span>LIVE DISPATCH · FREE FREIGHT ON ORDERS ≥ ₹20,000</span>
        <span>HYDERABAD 3.5 MTPA · VIZAG 2.0 MTPA · CHENNAI 1.5 MTPA</span>
      </div>
    </div>
  );
}
