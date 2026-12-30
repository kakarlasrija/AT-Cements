import React, { useContext, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ShoppingCart, LogOut, Menu, X } from "lucide-react";
import { Cartcontext } from "../Context/shopContext";
import "./Navbar.css";

const desktopPages = [
  { name: "Home", path: "/" },
  { name: "Catalog", path: "/products" },
  { name: "Orders", path: "/orders" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

export default function ResponsiveAppBar() {
  const navigate = useNavigate();
  const location = useLocation();
  const Globalstate = useContext(Cartcontext);
  const state = Globalstate?.state || [];
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isLoggedIn = Boolean(localStorage.getItem("tokenData"));
  const bagCount = state.reduce((sum, item) => sum + (item.quantity || 1), 0);

  return (
    <header className="site-header">
      <div className="wrap site-header__inner">
        <Link to="/" className="brand-mark" aria-label="AT Cements home">
          <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
            <rect x="2" y="2" width="10" height="22" rx="1.5" fill="#B8F22E" />
            <rect x="14" y="10" width="10" height="14" rx="1.5" fill="#D6D8D5" />
            <rect x="14" y="2" width="10" height="6" rx="1" fill="#4B504C" />
          </svg>
          <span className="brand-mark__text">AT Cements</span>
        </Link>

        <nav className="site-nav" aria-label="Primary">
          {desktopPages.map((page) => {
            const isActive =
              page.path === "/"
                ? location.pathname === "/" || location.pathname === "/home"
                : location.pathname.toLowerCase().startsWith(page.path);
            return (
              <Link
                key={page.name}
                to={page.path}
                className={`site-nav__link ${isActive ? "is-active" : ""}`}
              >
                {page.name}
              </Link>
            );
          })}
        </nav>

        <div className="site-header__actions">
          {isLoggedIn ? (
            <button
              type="button"
              className="nav-text-action"
              onClick={() => navigate("/logout")}
              aria-label="Sign out"
            >
              <LogOut size={16} strokeWidth={1.7} />
              <span>Sign out</span>
            </button>
          ) : (
            <Link to="/login" className="nav-text-action">
              Sign in
            </Link>
          )}

          <button
            type="button"
            className="nav-cart-btn"
            onClick={() => navigate("/cart")}
            aria-label={`Cart with ${bagCount} items`}
          >
            <ShoppingCart size={16} strokeWidth={1.9} />
            <span className="mono">{bagCount}</span>
          </button>

          <button
            type="button"
            className="nav-menu-toggle"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? <X size={20} strokeWidth={1.8} /> : <Menu size={20} strokeWidth={1.8} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="mobile-drawer">
          <div className="wrap mobile-drawer__inner">
            {desktopPages.map((page) => (
              <Link
                key={page.name}
                to={page.path}
                className="mobile-drawer__link"
                onClick={() => setMobileMenuOpen(false)}
              >
                {page.name}
              </Link>
            ))}
            <div className="mobile-drawer__divider" />
            {isLoggedIn ? (
              <Link
                to="/logout"
                className="mobile-drawer__link"
                onClick={() => setMobileMenuOpen(false)}
              >
                Sign out
              </Link>
            ) : (
              <Link
                to="/login"
                className="mobile-drawer__link"
                onClick={() => setMobileMenuOpen(false)}
              >
                Sign in
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
