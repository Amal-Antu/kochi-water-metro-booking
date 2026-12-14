import { Box, Typography, TextField, Button } from "@mui/material";
import { Link } from "react-router-dom";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import EmailIcon from "@mui/icons-material/Email";

function Footer() {
  return (
    <Box
      sx={{
        width: "100%",
        background: "linear-gradient(to right, #1b78d1, #1bb3d1)",
        color: "white",
        mt: 10,
        pt: 6,
        pb: 2,
      }}
    >
      {/* Top Footer */}
      <Box
        sx={{
          maxWidth: "1200px",
          margin: "auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: 6,
          alignItems: "start",
        }}
      >
        {/* Left Section */}
        <Box sx={{ textAlign: "center" }}>
          <img
            src="/logo.png"
            alt="Water Metro"
            style={{ height: "60px", marginBottom: "10px" }}
          />

          <Typography>4th Floor</Typography>
          <Typography>JLN Metro Station</Typography>
          <Typography>Kaloor, Cochin - 682017</Typography>

          <Box sx={{ mt: 2, display: "flex", justifyContent: "center", gap: 2 }}>
            <FacebookIcon sx={{ cursor: "pointer" }} />
            <InstagramIcon sx={{ cursor: "pointer" }} />
            <EmailIcon sx={{ cursor: "pointer" }} />
          </Box>
        </Box>

        {/* Quick Links */}
        <Box sx={{ textAlign: "center" }}>
          <Typography variant="h6" sx={{ mb: 2 }}>
            Quick Links
          </Typography>

          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 1,
              alignItems: "center",
            }}
          >
            <Link to="/" style={{ textDecoration: "none", color: "white" }}>
              Home
            </Link>

            <Link to="/aboutus" style={{ textDecoration: "none", color: "white" }}>
              About Us
            </Link>

            <Link to="/route" style={{ textDecoration: "none", color: "white" }}>
              Terminals
            </Link>

            <Link
              to="/knowyourjourney"
              style={{ textDecoration: "none", color: "white" }}
            >
              Know Your Journey
            </Link>
          </Box>
        </Box>

        {/* Contact Section */}
        <Box sx={{ textAlign: "center" }}>
          <Typography variant="h6" sx={{ mb: 2 }}>
            Get in Touch
          </Typography>

          <Typography sx={{ mb: 1 }}>📞 +91 7511165656</Typography>

          <Typography sx={{ mb: 2 }}>
            ✉ customercare@watermetro.co.in
          </Typography>

          <Box sx={{ display: "flex", justifyContent: "center" }}>
            <TextField
              placeholder="email@example.com"
              size="small"
              sx={{
                background: "white",
                borderRadius: "4px 0 0 4px",
                width: "220px",
              }}
            />

            <Button
              variant="contained"
              sx={{
                borderRadius: "0 4px 4px 0",
                background: "#0b63ce",
              }}
            >
              Subscribe
            </Button>
          </Box>
        </Box>
      </Box>

      {/* Bottom Footer */}
      <Box
        sx={{
          borderTop: "1px solid rgba(255,255,255,0.3)",
          mt: 5,
          pt: 2,
          textAlign: "center",
        }}
      >
        <Typography>© 2025 Kochi Water Metro</Typography>
      </Box>
    </Box>
  );
}

export default Footer;