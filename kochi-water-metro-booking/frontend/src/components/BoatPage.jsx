import { useEffect, useState } from "react";
import {
Box,
Button,
Table,
TableHead,
TableRow,
TableCell,
TableBody,
Typography,
IconButton
} from "@mui/material";

import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import { toast } from "react-hot-toast";

import CreateBoatModal from "./CreateBoatModal";
import api from "../config/axiosInstance";

function BoatPage() {

const [boats, setBoats] = useState([]);
const [employees, setEmployees] = useState([]);

const [open, setOpen] = useState(false);
const [editingBoat, setEditingBoat] = useState(null);

const fetchEmployees = async () => {
  try {
    const res = await api.get("/users");
    setEmployees(res.data.users);
  } catch (error) {
    console.error("Failed to fetch employees", error);
    toast.error("Failed to load employees");
  }
};

const fetchBoats = async () => {
  try {
    const res = await api.get("/boats");
    setBoats(res.data.boats);
  } catch (error) {
    console.error("Failed to fetch boats", error);
    toast.error("Failed to load boats");
  }
};

useEffect(() => {
  const init = async () => {
    try {
      await Promise.all([fetchBoats(), fetchEmployees()]);
    } catch (error) {
      console.error("Failed to initialize", error);
    }
  };
  init();
}, []);

const refresh = () => {
  fetchBoats();
  fetchEmployees();
};

const getEmployeeName = (id) => {
  const emp = employees.find(e => e._id === id);
  return emp ? emp.name : "Not Assigned";
};

const handleDelete = async (id) => {
  try {
    await api.delete(`/boats/${id}`);
    toast.success("Boat deleted");
    refresh();
  } catch (error) {
    console.error("Boat delete failed", error);
    toast.error(error.response?.data?.message || "Failed to delete boat");
  }
};

const handleEdit = (boat) => {
  setEditingBoat(boat);
  setOpen(true);
};

return (

<Box sx={{ maxWidth: "1200px", margin: "auto", mt: 12 }}>

<Typography variant="h5" sx={{ mb: 3 }}>
Water Metro - Boats
</Typography>

<Box sx={{ display: "flex", justifyContent: "flex-end", mb: 2 }}>

<Button
variant="contained"
onClick={() => {
setEditingBoat(null);
setOpen(true);
}}
>
+ CREATE BOAT
</Button>

</Box>

<Table>

<TableHead sx={{ background: "#1976d2" }}>

<TableRow>

<TableCell sx={{ color: "white" }}>
Boat Name
</TableCell>

<TableCell sx={{ color: "white" }}>
Capacity
</TableCell>

<TableCell sx={{ color: "white" }}>
Assigned Employee
</TableCell>

<TableCell sx={{ color: "white" }}>
Action
</TableCell>

</TableRow>

</TableHead>

<TableBody>

{boats.map((boat) => (

<TableRow key={boat._id}>

<TableCell>
{boat.name}
</TableCell>

<TableCell>
{boat.capacity}
</TableCell>

<TableCell>
{getEmployeeName(boat.userId?._id ?? boat.userId)}
</TableCell>

<TableCell>

<IconButton onClick={() => handleEdit(boat)}>
<EditIcon />
</IconButton>

<IconButton onClick={() => handleDelete(boat._id)}>
<DeleteIcon />
</IconButton>

</TableCell>

</TableRow>

))}

</TableBody>

</Table>

<CreateBoatModal
open={open}
editingBoat={editingBoat}
handleClose={() => {
setOpen(false);
setEditingBoat(null);
refresh();
}}
/>

</Box>

);
}

export default BoatPage;