import React, { useState, useEffect, useContext } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Minus, Plus, ShoppingBag, Truck, ShieldCheck } from "lucide-react";
import { toast } from "react-toastify";
import { Cartcontext } from "../Context/shopContext";
import { findProduct } from "../Services/product-service";
import "./ProductDetails.css";

export default function ProductDetails() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { dispatch } = useContext(Cartcontext);

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(10);

  useEffect(() => {
    setLoading(true);
    findProduct(productId)
      .then((data) => {
        setProduct({
          id: data.id,
          name: data.name,
          description: data.description,
          price: data.price,
          image: data.image,
          categoryId: data.categoryId,
          categoryName: data.categoryName,
          bagQuantity: data.bagQuantity,
        });
      })
      .catch((error) => {
        console.log(error);
        toast.error(error.response?.data?.message || "Failed to load product details");
      })
      .finally(() => setLoading(false));
  }, [productId]);

  if (loading) {
    return (
      <div className="detail-page">
        <div className="wrap detail-loading mono">Loading product specification...</div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="detail-page">
        <div className="wrap detail-loading">
          <h2>Product not found</h2>
          <Link to="/products" className="btn-secondary">Back to catalog</Link>
        </div>
      </div>
    );
  }

  const imageSrc = product.image
    ? product.image.startsWith("http")
      ? product.image
      : `/images/${product.image}`
    : "/images/hero_concrete_plant.jpg";

  const lineTotal = (Number(product.price) || 0) * qty;

  const handleAddToCart = () => {
    dispatch({
      type: "ADD",
      payload: { ...product, quantity: qty },
    });
    toast.success(`${product.name} added to cart`);
    navigate("/cart");
  };

  return (
    <div className="detail-page">
      <div className="detail-breadcrumb">
        <div className="wrap">
          <Link to="/products" className="back-crumb">
            <ArrowLeft size={16} strokeWidth={1.6} />
            Back to catalog
          </Link>
        </div>
      </div>

      <div className="wrap detail-grid">
        <div className="detail-media">
          <img src={imageSrc} alt={product.name} />
        </div>

        <div className="detail-info">
          <span className="spec-tag spec-tag--accent">
            {product.categoryName || "Cement"}
          </span>

          <h1>{product.name}</h1>

          <div className="detail-price-row">
            <span className="mono detail-price">₹{product.price}</span>
            <span className="mono detail-unit">/ 50 kg bag</span>
          </div>

          <p className="detail-desc">
            {product.description ||
              "Structural cement engineered for load-bearing concrete work, foundations, and architectural formwork."}
          </p>

          <dl className="detail-specs">
            <div>
              <dt>Grade category</dt>
              <dd>{product.categoryName || "Standard"}</dd>
            </div>
            <div>
              <dt>Bag packaging</dt>
              <dd className="mono">50 kg moisture-sealed</dd>
            </div>
            <div>
              <dt>Terminal stock</dt>
              <dd className="mono">{product.bagQuantity || 100} bags ready</dd>
            </div>
            <div>
              <dt>SKU reference</dt>
              <dd className="mono">AT-{String(product.id).padStart(4, "0")}</dd>
            </div>
          </dl>

          <div className="detail-order-bar">
            <div className="bag-stepper">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
              >
                <Minus size={16} strokeWidth={1.6} />
              </button>
              <input
                type="number"
                min="1"
                max="5000"
                className="mono"
                value={qty}
                aria-label="Bag quantity"
                onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
              />
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQty((q) => Math.min(5000, q + 1))}
              >
                <Plus size={16} strokeWidth={1.6} />
              </button>
            </div>

            <button
              type="button"
              className="btn-primary detail-add-btn"
              onClick={handleAddToCart}
            >
              <ShoppingBag size={16} strokeWidth={1.6} />
              Add to cart · <span className="mono">₹{lineTotal.toLocaleString("en-IN")}</span>
            </button>
          </div>

          <div className="detail-assurances">
            <span>
              <Truck size={16} strokeWidth={1.8} color="#2A5910" />
              Free dispatch on orders above ₹20,000
            </span>
            <span>
              <ShieldCheck size={16} strokeWidth={1.8} color="#2A5910" />
              Factory-sealed mill batch verification
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
