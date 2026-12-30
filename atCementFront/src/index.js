import React from "react";
import ReactDOM from "react-dom";
import "react-toastify/dist/ReactToastify.css";
import "./index.css";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import { createTheme, CssBaseline, ThemeProvider } from "@mui/material";
import { Context } from "./Context/shopContext";
import ScrollTop from "./Components/ScrollTop";
import { GoogleOAuthProvider } from "@react-oauth/google";

const root = document.getElementById("root");

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#b8f22e",
      contrastText: "#1a1c1b",
    },
    secondary: {
      main: "#222523",
      contrastText: "#e0e2df",
    },
    error: {
      main: "#b83a24",
    },
    background: {
      default: "#d6d8d5",
      paper: "#e0e2df",
    },
    text: {
      primary: "#1a1c1b",
      secondary: "#393d3a",
    },
    divider: "rgba(26, 28, 27, 0.16)",
  },
  typography: {
    fontFamily: '"Space Grotesk", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    button: { textTransform: "none", fontWeight: 600 },
  },
  shape: {
    borderRadius: 4,
  },
});

ReactDOM.render(
  <GoogleOAuthProvider clientId="927628207337-8u4tapocus1gn09gcu1efksdgh72c5s1.apps.googleusercontent.com">
    <React.StrictMode>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <BrowserRouter>
          <Context>
            <ScrollTop />
            <App />
          </Context>
        </BrowserRouter>
      </ThemeProvider>
    </React.StrictMode>
  </GoogleOAuthProvider>,
  root
);
