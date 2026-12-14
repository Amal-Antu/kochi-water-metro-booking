import { useState } from "react";
import {
  Modal,
  Box,
  Typography,
  TextField,
  Button,
  MenuItem
} from "@mui/material";
import api from "../config/axiosInstance";
import { toast } from "react-hot-toast";

const modalStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 420,
  backgroundColor: "white",
  borderRadius: "12px",
  boxShadow: 24,
  padding: "30px"
};

const locations = [
  "High Court",
  "Fort Kochi",
  "Vyttila",
  "Kakkanad",
  "Bolgatty",
  "Mattancherry"
];

function CreateRouteModal({ open, handleClose, refresh }) {

  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [fare, setFare] = useState("");

  const handleCreate = async () => {
    if (!from || !to || !fare) {
      toast.error("Please fill all fields");
      return;
    }

    if (from === to) {
      toast.error("From and To cannot be the same");
      return;
    }

    try {
      const res = await api.post("/routes", {
        fromLocation: from,
        toLocation: to,
        fare: Number(fare)
      });

      toast.success("Route created in MongoDB");
      if (refresh) refresh();
      handleClose();

      setFrom("");
      setTo("");
      setFare("");

      return res.data;
    } catch (error) {
      console.error("Route create failed", error);
      toast.error(error.response?.data?.message || "Route creation failed");
    }
  };

  return (
    <Modal open={open} onClose={handleClose}>

      <Box sx={modalStyle}>

        <Typography variant="h6" sx={{ mb: 3 }}>
          Create Route
        </Typography>

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 3
          }}
        >

          <TextField
            label="From Location"
            select
            fullWidth
            value={from}
            onChange={(e) => setFrom(e.target.value)}
          >
            {locations.map((loc) => (
              <MenuItem key={loc} value={loc}>
                {loc}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            label="To Location"
            select
            fullWidth
            value={to}
            onChange={(e) => setTo(e.target.value)}
          >
            {locations.map((loc) => (
              <MenuItem key={loc} value={loc}>
                {loc}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            label="Fare"
            type="number"
            fullWidth
            value={fare}
            onChange={(e) => setFare(e.target.value)}
          />

          <Button
            variant="contained"
            onClick={handleCreate}
          >
            CREATE
          </Button>

        </Box>

      </Box>

    </Modal>
  );
}

export default CreateRouteModal;