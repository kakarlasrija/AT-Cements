import * as React from "react";
import { Button } from "@mui/material";
import Tooltip from "@mui/material/Tooltip";
import { toast } from "react-toastify";
import { useState, useEffect, useContext } from "react";
import { Link, useParams, NavLink } from "react-router-dom";

import { Cartcontext } from "../Context/shopContext";

import "./ProductDetails.css";
import { findProduct } from "../Services/product-service";

export default function ProductDetails() {
  const { productId } = useParams();

  const [singleproductData, setSingleproductData] = useState({
    id: "",
    name: "",
    description: "",
    price: "",
    image: "",
    categoryId: "",
    categoryName: "",
    bagQuantity: "",
    quantity: 0,
  });

  useEffect(() => {
    const getSingleProductData = () => {
      findProduct(productId)
        .then((data) => {
          console.log(data);
          setSingleproductData({
            id: data.id,
            name: data.name,
            description: data.description,
            price: data.price,
            image: data.image,
            categoryId: data.categoryId,
            categoryName: data.categoryName,
            bagQuantity: data.bagQuantity,
            quantity: 1,
          });
        })
        .catch((error) => {
          console.log(error);
          toast.error(error.response.data.message, {
            position: "bottom-center",
            theme: "colored",
          });
        });
    };
    getSingleProductData();
  }, [productId]);

  const Globalstate = useContext(Cartcontext);
  const dispatch = Globalstate.dispatch;
  console.log(Globalstate);

  return (
    <>
      <div style={{ backgroundColor: "#161c2d", padding: "15px 30px", borderBottom: "1px solid rgba(255, 255, 255, 0.08)" }}>
        <Link
          to="/Products"
          style={{
            display: "inline-flex",
            alignItems: "center",
            color: "#f59e0b",
            textDecoration: "none",
            fontWeight: 600,
          }}
        >
          <h3>← Back to Products</h3>
        </Link>
      </div>
      <div className="boxView">
        <div className="box1">
          <Tooltip title="Zoom">
            <img
              alt={singleproductData.name}
              src={singleproductData.image ? (singleproductData.image.startsWith("http") ? singleproductData.image : "/images/" + singleproductData.image) : ""}
              style={{
                objectFit: "contain",
                width: "100%",
                borderRadius: "12px",
                padding: "20px",
                backgroundColor: "#111625",
                border: "1px solid rgba(255, 255, 255, 0.08)",
              }}
            />
          </Tooltip>
        </div>

        <div className="box2">
          <h2>{singleproductData.name}</h2>
          <span>
            <h4>
              <b>Bag Quantity : {singleproductData.bagQuantity} Kg</b>
            </h4>
          </span>
          <span>
            <h4>
              <b>Category : {singleproductData.categoryName}</b>
            </h4>
          </span>
          <br />

          <NavLink
            to="/Cart"
            style={{
              color: "rgb(144, 12, 63)",
            }}
            onClick={() =>
              dispatch({ type: "ADD", payload: singleproductData })
            }
          >
            <Button size="large" color="secondary" variant="contained">
              ADD TO CART
            </Button>
          </NavLink>
        </div>
      </div>
    </>
  );
}
