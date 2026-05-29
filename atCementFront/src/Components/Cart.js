/** @format */

import { useContext, useEffect } from "react";
import { Cartcontext } from "../Context/shopContext";
import "./Cart.css";
import DeleteIcon from "@mui/icons-material/Delete";
import { Button } from "@mui/material";
import AddIcon from "@material-ui/icons/Add";
import RemoveIcon from "@material-ui/icons/Remove";
import ButtonGroup from "@mui/material/ButtonGroup";
import { Link, useNavigate } from "react-router-dom";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import ShoppingBasketIcon from "@mui/icons-material/ShoppingBasket";

const Cart = () => {
  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem("tokenData")) {
      navigate("../Login");
      // } else if (!localStorage.getItem("gmailTokenData")) {
      //   navigate("../Login");
      // } else {
      //   return;
    }
  }, [navigate]);

  const Globalstate = useContext(Cartcontext);
  const state = Globalstate.state;
  const dispatch = Globalstate.dispatch;

  const subTotal = state.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);

  let shippingCharge = 300;
  const total = shippingCharge + subTotal;

  /*payload*/
  //----------
  // bagQuantity: 50;
  // categoryId: 1;
  // categoryName: "OPC";
  // description: "High Solid OPC cement";
  // id: 1;
  // image: "https://5.imimg.com/data5/SELLER/Default/2020/12/IW/KT/IK/116398139/sagar-portland-cement-500x500.png";
  // name: "SAGAR OPC Cement";
  // price: 370;
  // quantity: 4;

  const openCheckout = () => {
    console.log(state);
    let CartData = {
      item: [...state],
      total: subTotal,
      amount: total,
    };
    console.log(CartData);
    navigate("/checkout");
  };

  return (
    <>
      <div style={{ backgroundColor: "#161c2d", padding: "15px 30px", borderBottom: "1px solid rgba(255, 255, 255, 0.08)" }}>
        <Link
          to="/products"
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

      {state.length > 0 ? (
        <TableContainer component={Paper} sx={{ boxShadow: "none", border: "1px solid rgba(255, 255, 255, 0.08)", mt: 2 }}>
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            <TableHead sx={{ bgcolor: "#111625" }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 700, color: "#f8fafc" }}>Product Image</TableCell>
                <TableCell sx={{ fontWeight: 700, color: "#f8fafc" }}>Name</TableCell>
                <TableCell sx={{ fontWeight: 700, color: "#f8fafc" }}>Price</TableCell>
                <TableCell sx={{ fontWeight: 700, color: "#f8fafc" }}>Quantity</TableCell>
                <TableCell sx={{ fontWeight: 700, color: "#f8fafc" }}>Delete</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {state.map((item, index) => {
                const imageSrc = item.image 
                  ? (item.image.startsWith("http") ? item.image : "/images/" + item.image) 
                  : "/images/Cement-scaled.jpg";
                return (
                  <TableRow key={index} sx={{ "&:hover": { bgcolor: "rgba(255, 255, 255, 0.01)" } }}>
                    <TableCell component="th" scope="row">
                      <img
                        src={imageSrc}
                        alt="productImage"
                        style={{ width: "80px", height: "80px", objectFit: "contain", padding: "5px", backgroundColor: "#111625", borderRadius: "8px" }}
                      />
                    </TableCell>
                    <TableCell className="cartDetail">{item.name}</TableCell>
                    <TableCell className="cartDetail">{item.price}</TableCell>
                    <TableCell className="cartDetail">
                      <div className="quantity">
                        <ButtonGroup
                          variant="contained"
                          aria-label="outlined primary button group"
                        >
                          <Button
                            variant="contained"
                            onClick={() =>
                              dispatch({ type: "INCREASE", payload: item })
                            }
                          >
                            <AddIcon fontSize="medium" />
                          </Button>
                          <Button variant="contained">{item.quantity}</Button>

                          <Button
                            variant="contained"
                            onClick={() => {
                              if (item.quantity > 1) {
                                dispatch({ type: "DECREASE", payload: item });
                              } else {
                                dispatch({ type: "REMOVE", payload: item });
                              }
                            }}
                          >
                            <RemoveIcon color="secondary" fontSize="medium" />
                          </Button>
                        </ButtonGroup>
                      </div>
                    </TableCell>
                    <TableCell>
                      <h2
                        onClick={() =>
                          dispatch({ type: "REMOVE", payload: item })
                        }
                      >
                        <DeleteIcon />
                      </h2>
                    </TableCell>
                  </TableRow>
                );
              })}

              <TableRow>
                <TableCell>Shipping Charge</TableCell>
                <TableCell>{shippingCharge}/-</TableCell>
              </TableRow>

              <TableRow>
                <TableCell>Sub-Total</TableCell>
                <TableCell>{state.length > 0 && <h3>{subTotal}</h3>}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Total Rs</TableCell>
                <TableCell>{<h2>{total}</h2>}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>
                  <Button
                    size="large"
                    variant="contained"
                    endIcon={<ShoppingBasketIcon />}
                    onClick={openCheckout}
                  >
                    CheckOut
                  </Button>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      ) : (
        <div className="cartEmpty">
          <h3>Your Cart is Empty</h3>
        </div>
      )}
    </>
  );
};

export default Cart;
