import React from "react";
import ReactDOM from "react-dom";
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
    mode: "dark",
    primary: {
      main: "#f59e0b", // Amber Gold
      contrastText: "#0b0f19",
    },
    secondary: {
      main: "#10b981", // Emerald green
    },
    background: {
      default: "#0b0f19",
      paper: "#161c2d",
    },
    text: {
      primary: "#f8fafc",
      secondary: "#94a3b8",
    },
  },
  typography: {
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    h1: { fontFamily: "'Outfit', sans-serif" },
    h2: { fontFamily: "'Outfit', sans-serif" },
    h3: { fontFamily: "'Outfit', sans-serif" },
    h4: { fontFamily: "'Outfit', sans-serif" },
    h5: { fontFamily: "'Outfit', sans-serif" },
    h6: { fontFamily: "'Outfit', sans-serif" },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: "none",
          fontWeight: 600,
          padding: "10px 24px",
          transition: "all 0.2s ease-in-out",
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          backgroundColor: "#161c2d",
          backgroundImage: "none",
          border: "1px solid rgba(255, 255, 255, 0.08)",
        },
      },
    },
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
