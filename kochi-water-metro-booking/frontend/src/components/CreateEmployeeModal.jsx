import { useState, useEffect } from "react";
import {
  Modal,
  Box,
  Typography,
  TextField,
  Button,
  MenuItem
} from "@mui/material";

import { updateItem } from "../utils/demoDB";

const modalStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 420,
  backgroundColor: "white",
  borderRadius: "20px",
  boxShadow: 24,
  padding: "40px"
};

function EditEmployeeModal({ open, handleClose, employee }) {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");

  useEffect(() => {

    if (employee) {
      setName(employee.name);
      setEmail(employee.email);
      setRole(employee.role);
    }

  }, [employee]);

  const handleSave = () => {

    if (!name || !email) {
      alert("Please fill all fields");
      return;
    }

    updateItem("employees", employee.id, {
      name,
      email,
      role
    });

    handleClose();
    window.location.reload();
  };

  return (

    <Modal open={open} onClose={handleClose}>

      <Box sx={modalStyle}>

        <Typography
          variant="h6"
          sx={{ textAlign: "center", mb: 4 }}
        >
          Edit Employee
        </Typography>

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 3
          }}
        >

          <TextField
            label="Name"
            fullWidth
            value={name}
            onChange={(e)=>setName(e.target.value)}
          />

          <TextField
            label="Email"
            fullWidth
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
          />

          <TextField
            label="Role"
            select
            fullWidth
            value={role}
            onChange={(e)=>setRole(e.target.value)}
          >
            <MenuItem value="employee">Employee</MenuItem>
            <MenuItem value="admin">Admin</MenuItem>
          </TextField>

          <Button
            variant="contained"
            sx={{ mt: 2 }}
            onClick={handleSave}
          >
            SAVE
          </Button>

        </Box>

      </Box>

    </Modal>
  );
}

export default EditEmployeeModal;   