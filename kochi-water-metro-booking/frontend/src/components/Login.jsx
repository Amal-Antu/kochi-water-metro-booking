import { useState } from "react";
import { Box, TextField, Button, Typography, CircularProgress, InputAdornment, IconButton } from "@mui/material";
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useUser } from "../context/useUser.hook.jsx";
import api from "../config/axiosInstance.js";

const Login = () => {

  const navigate = useNavigate();
  const { login } = useUser();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {

    e.preventDefault();
    
    if (!email || !password) {
      toast.error("Please enter email and password");
      return;
    }

    setLoading(true);

    try {
      const response = await api.post("/users/login", {
        email,
        password
      });

      const { token, user } = response.data;

      login(user, token);

      toast.success("Login successful");

      if (user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/");
      }
    } catch (error) {
      console.error("Login error:", error);
      toast.error(error.response?.data?.message || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(to bottom,#0096c7,#48cae4)"
      }}
    >
      <Box
        sx={{
          width: "350px",
          background: "white",
          borderRadius: "15px",
          padding: "35px",
          textAlign: "center",
          boxShadow: "0px 8px 20px rgba(0,0,0,0.2)"
        }}
      >

        <img
          src="https://cdn-dev.watermetro.co.in/logo_c478d0c525.png"
          alt="Water Metro"
          style={{ height: "60px", marginBottom: "20px" }}
        />

        <Typography variant="h5" sx={{ mb: 3 }}>
          Login
        </Typography>

        <form onSubmit={handleSubmit}>

          <TextField
            label="Email"
            fullWidth
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            disabled={loading}
            sx={{ mb: 2 }}
          />

          <TextField
            label="Password"
            type={showPassword ? "text" : "password"}
            fullWidth
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            disabled={loading}
            sx={{ mb: 3 }}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    edge="end"
                    onClick={() => setShowPassword(prev => !prev)}
                    onMouseDown={(e) => e.preventDefault()}
                    size="large"
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              )
            }}
          />

          <Button
            type="submit"
            variant="contained"
            fullWidth
            disabled={loading}
            sx={{ position: "relative" }}
          >
            {loading ? <CircularProgress size={24} /> : "LOGIN"}
          </Button>

        </form>

      </Box>
    </Box>
  );
};

export default Login;