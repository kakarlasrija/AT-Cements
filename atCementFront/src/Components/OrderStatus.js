import React from "react";
import { useNavigate } from "react-router-dom";
import { Check, ArrowRight } from "lucide-react";
import { doRefresh } from "../Auth/auth";
import "./OrderStatus.css";

export default function OrderStatus() {
  const navigate = useNavigate();
  const raw = localStorage.getItem("orderData");
  const data = raw ? JSON.parse(raw) : {};

  const backToHome = () => {
    localStorage.removeItem("orderData");
    localStorage.removeItem("cartStorage");
    navigate("../home");
    doRefresh();
  };

  return (
    <div className="receipt-page">
      <div className="wrap receipt-wrap">
        <div className="receipt-card">
          <div className="receipt-card__head">
            <span className="spec-tag spec-tag--dark-emerald">
              <Check size={12} strokeWidth={2.5} />
              Scheduled
            </span>
            <h1>Dispatch receipt</h1>
            <p>Your wholesale order details have been saved for terminal dispatch.</p>
          </div>

          <dl className="receipt-rows">
            <div>
              <dt>Customer name</dt>
              <dd>{data.name || "Not provided"}</dd>
            </div>
            <div>
              <dt>Phone number</dt>
              <dd className="mono">{data.phoneNumber || "Not provided"}</dd>
            </div>
            <div>
              <dt>Email address</dt>
              <dd>{data.emailAddress || "Not provided"}</dd>
            </div>
            <div>
              <dt>Delivery address</dt>
              <dd>
                {[data.address1, data.pincode, data.country].filter(Boolean).join(", ") || "Not provided"}
              </dd>
            </div>
            <div>
              <dt>Payment method</dt>
              <dd className="mono">{data.payment ? data.payment.toUpperCase() : "Not provided"}</dd>
            </div>
          </dl>

          <div className="receipt-card__foot">
            <button type="button" className="btn-primary summary-cta" onClick={backToHome}>
              Return to catalog
              <ArrowRight size={16} strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
