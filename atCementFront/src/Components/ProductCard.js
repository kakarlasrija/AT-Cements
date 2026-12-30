import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import "./ProductCard.css";

export default function ProductCard({ data }) {
  const navigate = useNavigate();

  const imageSrc = data.image
    ? data.image.startsWith("http")
      ? data.image
      : `/images/${data.image}`
    : "/images/hero_concrete_plant.jpg";

  return (
    <article
      className="product-card"
      onClick={() => navigate(`/products/${data.id}`)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          navigate(`/products/${data.id}`);
        }
      }}
      aria-label={`View ${data.name}`}
    >
      <div className="product-card__media">
        <img src={imageSrc} alt={data.name} loading="lazy" />
        <span className="product-card__stock mono">
          {data.bagQuantity ? `${data.bagQuantity} in stock` : "50 kg"}
        </span>
      </div>

      <div className="product-card__body">
        <div className="product-card__meta">
          <span className="spec-tag spec-tag--lime">
            {data.categoryName || "Cement"}
          </span>
          <ArrowUpRight size={16} strokeWidth={1.6} className="product-card__arrow" />
        </div>

        <h3 className="product-card__title">{data.name}</h3>

        {data.description && (
          <p className="product-card__desc">{data.description}</p>
        )}

        <div className="product-card__footer">
          <span className="product-card__price mono">₹{data.price}</span>
          <span className="product-card__unit mono">/ 50 kg bag</span>
        </div>
      </div>
    </article>
  );
}
