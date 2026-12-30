import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { toast } from "react-toastify";
import "./Footer.css";

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    toast.success("Rate alerts subscription noted.");
    setEmail("");
  };

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <div className="brand-mark">
              <svg width="24" height="24" viewBox="0 0 26 26" fill="none" aria-hidden="true">
                <rect x="2" y="2" width="10" height="22" rx="1.5" fill="#B8F22E" />
                <rect x="14" y="10" width="10" height="14" rx="1.5" fill="#D6D8D5" />
                <rect x="14" y="2" width="10" height="6" rx="1" fill="#4B504C" />
              </svg>
              <span className="brand-mark__text">AT Cements</span>
            </div>
            <p className="site-footer__desc">
              Direct-from-mill wholesale cement supply for residential, commercial, and infrastructure contractors across Telangana, Andhra Pradesh, and Tamil Nadu.
            </p>
            <div className="site-footer__meta mono">
              <span>Hyderabad · Vizag · Chennai</span>
            </div>
          </div>

          <div className="site-footer__col">
            <h4>Directory</h4>
            <ul>
              <li><Link to="/products">Cement catalog</Link></li>
              <li><Link to="/about">Operations & heritage</Link></li>
              <li><Link to="/contact">Dispatch & FAQ</Link></li>
              <li><Link to="/orders">Order history</Link></li>
              <li><Link to="/orderStatus">Latest receipt</Link></li>
            </ul>
          </div>

          <div className="site-footer__col">
            <h4>Account</h4>
            <ul>
              <li><Link to="/login">Sign in</Link></li>
              <li><Link to="/signUp">Create contractor account</Link></li>
              <li><Link to="/cart">Bulk cart</Link></li>
              <li><Link to="/checkout">Checkout</Link></li>
            </ul>
          </div>

          <div className="site-footer__col">
            <h4>Terminal rate alerts</h4>
            <p className="site-footer__note">
              Monthly ex-mill rate sheets for OPC 53, PPC, and slag variants.
            </p>
            <form className="site-footer__form" onSubmit={handleSubscribe}>
              <input
                type="email"
                required
                aria-label="Email address for rate alerts"
                placeholder="Work email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" aria-label="Subscribe to rate alerts">
                <ArrowRight size={16} strokeWidth={1.6} />
              </button>
            </form>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>© {new Date().getFullYear()} AT Cements Wholesale</span>
          <span className="mono">IS 12269 · IS 1489 · IS 455</span>
        </div>
      </div>
    </footer>
  );
}
