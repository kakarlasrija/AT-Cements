import * as React from "react";
import { useContext } from "react";
import { Cartcontext } from "../Context/shopContext";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import MenuIcon from "@mui/icons-material/Menu";
import Container from "@mui/material/Container";
import Button from "@mui/material/Button";
import LoginIcon from "@mui/icons-material/Login";
import LogoutIcon from "@mui/icons-material/Logout";
import MenuItem from "@mui/material/MenuItem";
import { Link, useNavigate } from "react-router-dom";
import Badge from "@mui/material/Badge";
import { styled } from "@mui/material/styles";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import "./Navbar.css";

const desktopPages = ["Home", "Products", "About", "Contact"];
const mobilePages = [
  "Home",
  "Products",
  "About",
  "Contact",
  "Login",
  "SignUp",
  "Logout",
];

function ResponsiveAppBar() {
  const navigate = useNavigate();
  const [anchorElNav, setAnchorElNav] = React.useState(null);

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const openShoppingCart = () => {
    navigate("../cart");
  };

  const openLogin = () => {
    navigate("../login");
  };

  const openLogout = () => {
    navigate("../logout");
  };

  const StyledBadge = styled(Badge)(({ theme }) => ({
    "& .MuiBadge-badge": {
      right: -3,
      top: 3,
      border: `2px solid #0b0f19`,
      padding: "0 4px",
      backgroundColor: "#f59e0b",
      color: "#0b0f19",
      fontWeight: 700,
    },
  }));

  const Globalstate = useContext(Cartcontext);
  const state = Globalstate.state;

  return (
    <AppBar position="sticky" sx={{ bgcolor: "#0b0f19", borderBottom: "1px solid rgba(255, 255, 255, 0.08)", boxShadow: "none" }}>
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ height: 80 }}>
          {/* Logo - Desktop */}
          <Typography
            variant="h6"
            noWrap
            component="a"
            href="/"
            sx={{
              mr: 4,
              display: { xs: "none", md: "flex" },
              alignItems: "center",
            }}
          >
            <img
              src={require("../Images/new.PNG")}
              style={{ borderRadius: "8px", height: "55px", objectFit: "contain" }}
              alt="AT Cements Logo"
            />
          </Typography>

          {/* Menu - Mobile */}
          <Box
            sx={{
              flexGrow: 1,
              display: { xs: "flex", md: "none" },
            }}
          >
            <IconButton
              size="large"
              aria-label="menu"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={handleOpenNavMenu}
              color="inherit"
            >
              <MenuIcon sx={{ color: "#f59e0b" }} />
            </IconButton>
            <Menu
              id="menu-appbar"
              anchorEl={anchorElNav}
              anchorOrigin={{
                vertical: "bottom",
                horizontal: "left",
              }}
              keepMounted
              transformOrigin={{
                vertical: "top",
                horizontal: "left",
              }}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              sx={{
                display: { xs: "block", md: "none" },
                "& .MuiPaper-root": {
                  bgcolor: "#161c2d",
                  backgroundImage: "none",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  minWidth: 200,
                }
              }}
            >
              {mobilePages.map((page, i) => (
                <MenuItem
                  key={i}
                  onClick={handleCloseNavMenu}
                  sx={{
                    py: 1.5,
                    borderBottom: i < mobilePages.length - 1 ? "1px solid rgba(255, 255, 255, 0.05)" : "none"
                  }}
                >
                  <Typography textAlign="center" sx={{ width: "100%" }}>
                    <Link to={`${page.toLowerCase() === "home" ? "/" : "/" + page.toLowerCase()}`} style={{ textDecoration: "none" }}>
                      <span className="pageNames" style={{ color: "#f59e0b", fontWeight: 600 }}>
                        {page}
                      </span>
                    </Link>
                  </Typography>
                </MenuItem>
              ))}
            </Menu>
          </Box>

          {/* Logo - Mobile */}
          <Typography
            variant="h5"
            noWrap
            component="a"
            href="/"
            sx={{
              display: { xs: "flex", md: "none" },
              flexGrow: 1,
              justifyContent: "center",
            }}
          >
            <img
              src={require("../Images/new.PNG")}
              style={{ borderRadius: "8px", height: "45px", objectFit: "contain" }}
              alt="AT Cements Logo"
            />
          </Typography>

          {/* Nav Items - Desktop */}
          <Box
            sx={{
              flexGrow: 1,
              display: { xs: "none", md: "flex" },
              gap: 2,
            }}
          >
            {desktopPages.map((page, i) => (
              <Button
                key={i}
                onClick={handleCloseNavMenu}
                sx={{ my: 2, color: "white", display: "block" }}
              >
                <Link to={`${page.toLowerCase() === "home" ? "/" : "/" + page.toLowerCase()}`} style={{ textDecoration: "none" }}>
                  <span className="pageNames" style={{ color: "#f8fafc", fontWeight: 600 }}>
                    {page}
                  </span>
                </Link>
              </Button>
            ))}
          </Box>

          {/* Actions - Right */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
            }}
          >
            <IconButton aria-label="cart" onClick={openShoppingCart} sx={{ p: 1.5 }}>
              <StyledBadge badgeContent={state.length}>
                <ShoppingCartIcon sx={{ color: "#f8fafc", fontSize: 26 }} />
              </StyledBadge>
            </IconButton>

            <IconButton aria-label="Login" onClick={openLogin} sx={{ display: { xs: "none", sm: "inline-flex" } }}>
              <LoginIcon sx={{ color: "#f59e0b" }} />
            </IconButton>

            <IconButton aria-label="Logout" onClick={openLogout} sx={{ display: { xs: "none", sm: "inline-flex" } }}>
              <LogoutIcon sx={{ color: "#ef4444" }} />
            </IconButton>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
export default ResponsiveAppBar;
