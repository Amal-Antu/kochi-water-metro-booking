import { useState, useEffect } from "react";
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

function CreateBoatModal({ open, handleClose, editingBoat }) {

const [name,setName] = useState("");
const [capacity,setCapacity] = useState("");
const [employeeId,setEmployeeId] = useState("");

const [employees,setEmployees] = useState([]);
const [boats,setBoats] = useState([]);
const [routeId, setRouteId] = useState("");
const [routes, setRoutes] = useState([]);

useEffect(()=>{
  const init = async () => {
    try {
      const usersRes = await api.get('/users');
      setEmployees(usersRes.data.users);

      const boatsRes = await api.get('/boats');
      setBoats(boatsRes.data.boats);

      const routesRes = await api.get('/routes');
      setRoutes(routesRes.data);

      if (!routeId && routesRes.data.length > 0) {
        setRouteId(routesRes.data[0]._id);
      }
    } catch (error) {
      console.error("Failed to load modal data", error);
      toast.error("Failed to load data for boat creation");
    }
  };

  init();

  if(editingBoat){
    setName(editingBoat.name);
    setCapacity(editingBoat.capacity ?? "");
    setEmployeeId(editingBoat.userId?._id ?? editingBoat.userId);
    setRouteId(editingBoat.routeId?._id ?? editingBoat.routeId);
  }

},[editingBoat]);

const handleSave = async () => {

  if(!name || !capacity || !employeeId){
    alert("Fill all fields");
    return;
  }

  const alreadyAssigned = boats.find(
    boat => boat.userId === employeeId && boat._id !== editingBoat?._id
  );

  if(alreadyAssigned){
    alert("Employee already assigned to another boat");
    return;
  }

  try {
    if(editingBoat){
      await api.patch(`/boats/${editingBoat._id}`, {
        name,
        capacity: Number(capacity),
        userId: employeeId,
        routeId
      });
      toast.success("Boat updated in MongoDB");
    } else {
      await api.post("/boats", {
        name,
        capacity: Number(capacity),
        userId: employeeId,
        routeId
      });
      toast.success("Boat created in MongoDB");
    }

    handleClose();
    setName("");
    setCapacity("");
    setEmployeeId("");

  } catch (error) {
    console.error("Boat save failed", error);
    toast.error(error.response?.data?.message || "Boat save failed");
  }
};

return(

<Modal open={open} onClose={handleClose}>

<Box sx={modalStyle}>

<Typography variant="h6" sx={{mb:3}}>
{editingBoat ? "Edit Boat" : "Create Boat"}
</Typography>

<Box
sx={{
display:"flex",
flexDirection:"column",
gap:3
}}
>

<TextField
            label="Boat Name"
            fullWidth
            value={name}
            onChange={(e)=>setName(e.target.value)}
          />

          <TextField
            label="Capacity"
            type="number"
            fullWidth
            value={capacity}
            onChange={(e)=>setCapacity(e.target.value)}
          />

          <TextField
            label="Select Route"
            select
            fullWidth
            value={routeId || ""}
            onChange={(e)=>setRouteId(e.target.value)}
            sx={{ mb: 2 }}
          >
            {routes.map(route => (
              <MenuItem key={route._id} value={route._id}>
                {route.fromLocation} - {route.toLocation}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            label="Assign Employee"
            select
            fullWidth
            value={employeeId || ""}
            onChange={(e)=>setEmployeeId(e.target.value)}
          >
            {employees.map(emp => {
              const assigned = boats.some(
                b => (b.userId?._id ?? b.userId) === emp._id && (editingBoat ? (b._id !== editingBoat._id) : true)
              );
              return (
                <MenuItem key={emp._id} value={emp._id} disabled={assigned}>
                  {emp.name}
                </MenuItem>
              );
            })}
          </TextField>

          <Button
            variant="contained"
            onClick={handleSave}
          >
            SAVE
          </Button>

        </Box>

      </Box>

    </Modal>

  );
}

export default CreateBoatModal;