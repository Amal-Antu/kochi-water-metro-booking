import { Link, useNavigate } from "react-router-dom";
import { Box, Button, IconButton, Menu, MenuItem } from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import { useState } from "react";

import { useUser } from "../context/useUser.hook.jsx";

function Navbar() {

  const { user, logout } = useUser();
  const navigate = useNavigate();

  const [anchorEl, setAnchorEl] = useState(null);

  const openMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const closeMenu = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (

    <Box
      sx={{
        position: "fixed",
        top: 0,
        width: "100%",
        height: "80px",
        background: "#fff",
        borderBottom: "1px solid #ddd",
        display: "grid",
        gridTemplateColumns: "200px 1fr 250px",
        alignItems: "center",
        px: 4,
        zIndex: 999
      }}
    >

      {/* LOGO */}

      <Box>
        <Link to="/">
          <img
            src="/logo.png"
            alt="logo"
            style={{
              height: "60px",
              cursor: "pointer"
            }}
          />
        </Link>
      </Box>


      {/* CENTER MENU */}

      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          gap: "40px",
          fontWeight: 500
        }}
      >

        <Link to="/">HOME</Link>

        {!user && (
          <>
            <Link to="/aboutus">ABOUT US</Link>
            <Link to="/knowyourjourney">KNOW YOUR JOURNEY</Link>
          </>
        )}

        {user && (
          <>
            <Link to="/route">ROUTES</Link>
            <Link to="/service">SERVICES</Link>
            <Link to="/boat">BOATS</Link>

            {user.role === "admin" && (
              <Link to="/employees">EMPLOYEES</Link>
            )}

            <Link to="/leave">LEAVES</Link>
          </>
        )}

      </Box>


      {/* RIGHT SIDE */}

      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "center",
          gap: 2
        }}
      >

        {!user && (
          <>
            <Link to="/login">
              <Button variant="outlined">LOGIN</Button>
            </Link>

            <Link to="/register">
              <Button variant="outlined">REGISTER</Button>
            </Link>
          </>
        )}

        {user && (
          <>
            <NotificationsIcon
              sx={{ cursor: "pointer" }}
              onClick={() => navigate("/notification")}
            />

            <span>
              Hi {user.role === "admin" ? "Admin" : "Employee"}
            </span>

            <IconButton onClick={openMenu}>
              <AccountCircleIcon fontSize="large" />
            </IconButton>

            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={closeMenu}
            >
              <MenuItem onClick={handleLogout}>
                Logout
              </MenuItem>
            </Menu>
          </>
        )}

      </Box>

    </Box>
  );
}

export default Navbar;