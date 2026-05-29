import React from "react";
import "./Home.css";
import Button from "@mui/material/Button";
import Slider from "./Slider";
import Promotions from "./Promotions";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import CurrencyExchangeIcon from "@mui/icons-material/CurrencyExchange";
import LoyaltyIcon from "@mui/icons-material/Loyalty";
import PaymentsIcon from "@mui/icons-material/Payments";
import Grid from "@material-ui/core/Grid";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  const openProductPage = () => {
    navigate("../products");
  };

  return (
    <>
      <Promotions />
      <div className="home">
        <div className="flex-container">
          <div className="firsthalf">
            <h2>Buy Premium Online Cement at Wholesale Prices</h2>
            <h4>Industry-Standard Premium Quality Assured</h4>
            <h4>Direct Manufacturer Sourcing & Delivery</h4>
            <div className="call-action">
              <span>Call Us: +91 9700 500 527</span>
            </div>

            <Button
              variant="contained"
              color="primary"
              size="large"
              endIcon={<ArrowForwardIcon />}
              onClick={openProductPage}
              sx={{
                mt: 4,
                px: 5,
                py: 2,
                fontSize: "1rem",
                borderRadius: "30px",
                boxShadow: "0 10px 20px rgba(245, 158, 11, 0.2)",
                "&:hover": {
                  boxShadow: "0 15px 25px rgba(245, 158, 11, 0.3)",
                }
              }}
            >
              Shop Catalog
            </Button>
          </div>
          <div className="secondhalf">
            <img
              src={require("../Images/Cement-scaled.jpg")}
              alt="Cement bag catalog"
            />
          </div>
        </div>
      </div>

      <div style={{ padding: "40px 0", backgroundColor: "#0b0f19" }}>
        <Slider />
      </div>

      <div className="values">
        <div className="data">
          <LocalShippingIcon fontSize="large" />
          <p>
            <b>Free Shipping</b>
            <br />
            On all bulk orders above ₹20k
          </p>
        </div>
        <div className="data">
          <CurrencyExchangeIcon fontSize="large" />
          <p>
            <b>No Return Policy</b>
            <br />
            Sealed packaging guaranteed.
          </p>
        </div>
        <div className="data">
          <LoyaltyIcon fontSize="large" />
          <p>
            <b>Wholesale Prices</b>
            <br />
            Unbeatable direct distributor pricing.
          </p>
        </div>
        <div className="data">
          <PaymentsIcon fontSize="large" />
          <p>
            <b>100% Secure Payments</b>
            <br />
            COD / Cards / Net Banking / UPI
          </p>
        </div>
      </div>
    </>
  );
}
