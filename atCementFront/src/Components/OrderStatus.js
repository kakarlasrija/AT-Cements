import * as React from "react";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import ListItemAvatar from "@mui/material/ListItemAvatar";
import Avatar from "@mui/material/Avatar";
import PersonIcon from "@mui/icons-material/Person";
import PhoneAndroidIcon from "@mui/icons-material/PhoneAndroid";
import ApartmentIcon from "@mui/icons-material/Apartment";
import MailIcon from "@mui/icons-material/Mail";
import Divider from "@mui/material/Divider";
import PaymentIcon from "@mui/icons-material/Payment";
import Paper from "@mui/material/Paper";
import { useNavigate } from "react-router-dom";
import { doRefresh } from "../Auth/auth";

export default function OrderStatus() {
  let orderData = localStorage.getItem("orderData");
  let data = JSON.parse(orderData);
  console.log([data.address1, data.pincode, data.country]);

  const navigate = useNavigate();

  const backToHome = () => {
    localStorage.removeItem("orderData");
    localStorage.removeItem("cartStorage");
    navigate("../Home");
    doRefresh();
  };

  return (
    <>
      <Paper
        className="productsPaper"
        elevation={24}
        style={{
          flexDirection: "column",
          justifyContent: "center",
          textAlign: "center",
          alignItems: "center",
        }}
      >
        <h1>Order Details</h1>
        <List
          sx={{
            width: "100%",
            maxWidth: 360,
            bgcolor: "background.paper",
          }}
        >
          <ListItem>
            <ListItemAvatar>
              <Avatar>
                <PersonIcon />
              </Avatar>
            </ListItemAvatar>
            <ListItemText primary="Name" secondary={data.name} />
          </ListItem>
          <Divider variant="inset" component="li" />
          <ListItem>
            <ListItemAvatar>
              <Avatar>
                <PhoneAndroidIcon />
              </Avatar>
            </ListItemAvatar>
            <ListItemText primary="Phone Number" secondary={data.phoneNumber} />
          </ListItem>
          <Divider variant="inset" component="li" />
          <ListItem>
            <ListItemAvatar>
              <Avatar>
                <MailIcon />
              </Avatar>
            </ListItemAvatar>
            <ListItemText primary="Mail" secondary={data.emailAddress} />
          </ListItem>
          <Divider variant="inset" component="li" />
          <ListItem>
            <ListItemAvatar>
              <Avatar>
                <ApartmentIcon />
              </Avatar>
            </ListItemAvatar>
            <ListItemText
              primary="Address"
              secondary={[
                data.address1,
                ", ",
                data.pincode,
                ", ",
                data.country,
              ]}
            />
          </ListItem>
          <Divider variant="inset" component="li" />

          <ListItem>
            <ListItemAvatar>
              <Avatar>
                <PaymentIcon />
              </Avatar>
            </ListItemAvatar>
            <ListItemText primary="Payment" secondary={data.payment} />
          </ListItem>
        </List>

        <button
          className="button"
          variant="contained"
          type="submit"
          color="buttoncolor"
          onClick={backToHome}
          style={{
            margin: "3%",
          }}
        >
          Continue Shopping
        </button>
      </Paper>
    </>
  );
}
