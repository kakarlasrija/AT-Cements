import React, { useContext, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Cartcontext } from "../Context/shopContext";
import { Trash2, ArrowLeft, Plus, Minus, ArrowRight } from "lucide-react";
import "./Cart.css";

const Cart = () => {
  const navigate = useNavigate();
  const Globalstate = useContext(Cartcontext);
  const state = Globalstate.state;
  const dispatch = Globalstate.dispatch;

  useEffect(() => {
    if (!localStorage.getItem("tokenData")) {
      navigate("../login");
    }
  }, [navigate]);

  const subTotal = state.reduce((total, item) => total + item.price * item.quantity, 0);
  const shippingCharge = subTotal >= 20000 || subTotal === 0 ? 0 : 300;
  const total = shippingCharge + subTotal;

  return (
    <div className="cart-page">
      <div className="cart-top">
        <div className="wrap cart-top__inner">
          <div>
            <h1>Bulk cart</h1>
            <p>Orders reaching ₹20,000 qualify for free terminal dispatch.</p>
          </div>
          <Link to="/products" className="back-crumb">
            <ArrowLeft size={16} strokeWidth={1.6} />
            Back to catalog
          </Link>
        </div>
      </div>

      <div className="wrap cart-body">
        {state.length > 0 ? (
          <div className="cart-layout">
            <div className="cart-list">
              {state.map((item) => {
                const imageSrc = item.image
                  ? item.image.startsWith("http")
                    ? item.image
                    : `/images/${item.image}`
                  : "/images/hero_concrete_plant.jpg";

                return (
                  <div key={item.id} className="cart-row">
                    <div className="cart-row__thumb">
                      <img src={imageSrc} alt={item.name} />
                    </div>

                    <div className="cart-row__info">
                      <h3>{item.name}</h3>
                      <span className="mono cart-row__unit">
                        ₹{item.price} / bag
                      </span>
                    </div>

                    <div className="bag-stepper">
                      <button
                        type="button"
                        aria-label={`Decrease quantity for ${item.name}`}
                        onClick={() => {
                          if (item.quantity > 1) {
                            dispatch({ type: "DECREASE", payload: item });
                          } else {
                            dispatch({ type: "REMOVE", payload: item });
                          }
                        }}
                      >
                        <Minus size={14} strokeWidth={1.6} />
                      </button>
                      <span className="cart-row__qty mono">{item.quantity}</span>
                      <button
                        type="button"
                        aria-label={`Increase quantity for ${item.name}`}
                        onClick={() => dispatch({ type: "INCREASE", payload: item })}
                      >
                        <Plus size={14} strokeWidth={1.6} />
                      </button>
                    </div>

                    <div className="cart-row__total mono">
                      ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                    </div>

                    <button
                      type="button"
                      className="cart-row__remove"
                      aria-label={`Remove ${item.name}`}
                      onClick={() => dispatch({ type: "REMOVE", payload: item })}
                    >
                      <Trash2 size={16} strokeWidth={1.6} />
                    </button>
                  </div>
                );
              })}
            </div>

            <aside className="cart-summary">
              <h2>Order summary</h2>
              <dl className="summary-specs">
                <div>
                  <dt>Subtotal</dt>
                  <dd className="mono">₹{subTotal.toLocaleString("en-IN")}</dd>
                </div>
                <div>
                  <dt>Terminal dispatch</dt>
                  <dd className="mono">
                    {shippingCharge === 0 ? "Free" : `₹${shippingCharge}`}
                  </dd>
                </div>
              </dl>

              <div className="cart-summary__total">
                <span>Total</span>
                <span className="mono">₹{total.toLocaleString("en-IN")}</span>
              </div>

              <button
                type="button"
                className="btn-primary summary-cta"
                onClick={() => navigate("/checkout")}
              >
                Proceed to checkout
                <ArrowRight size={16} strokeWidth={1.6} />
              </button>
            </aside>
          </div>
        ) : (
          <div className="catalog-empty">
            <h3>Your cart is empty</h3>
            <p>Browse our live catalog to add cement bags to your dispatch order.</p>
            <Link to="/products" className="btn-primary">
              Browse catalog
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
