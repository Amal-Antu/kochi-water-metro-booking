import { useState, useEffect } from "react";
import toast from "react-hot-toast";

import {
  Box,
  Typography,
  Button,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  IconButton,
  Modal,
  TextField,
  MenuItem
} from "@mui/material";

import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import api from "../config/axiosInstance";

const times = [
  "06:00",
  "07:00",
  "08:00",
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00"
];

export default function ServicePage() {
  const [services, setServices] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [boats, setBoats] = useState([]);
  
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  
  const [form, setForm] = useState({
    routeId: "",
    boatId: "",
    time: ""
  });

  // Fetch all data from API
  const fetchServices = async () => {
    try {
      const res = await api.get("/services");
      setServices(res.data.services || []);
    } catch (error) {
      console.error("Failed to fetch services", error);
      toast.error("Failed to fetch services");
    }
  };

  const fetchRoutes = async () => {
    try {
      const res = await api.get("/routes");
      setRoutes(res.data);
    } catch (error) {
      console.error("Failed to fetch routes", error);
    }
  };

  const fetchBoats = async () => {
    try {
      const res = await api.get("/boats");
      setBoats(res.data.boats || []);
    } catch (error) {
      console.error("Failed to fetch boats", error);
    }
  };

  useEffect(() => {
    fetchServices();
    fetchRoutes();
    fetchBoats();
  }, []);


  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const openCreate = () => {
    setEditId(null);
    setForm({
      routeId: "",
      boatId: "",
      time: ""
    });
    setOpen(true);
  };

  const openEdit = (service) => {
    setEditId(service._id);
    setForm({
      routeId: service.routeId?._id || service.routeId,
      boatId: service.boatId?._id || service.boatId,
      time: service.time
    });
    setOpen(true);
  };

  const saveService = async () => {
    if (!form.routeId || !form.boatId || !form.time) {
      toast.error("All fields are required");
      return;
    }

    // Prevent same route + same time for different boats
    const conflict = services.find(
      (s) =>
        (s.routeId?._id || s.routeId) === form.routeId &&
        s.time === form.time &&
        s._id !== editId
    );

    if (conflict) {
      toast.error("Another boat already runs this route at this time.");
      return;
    }

    try {
      if (editId) {
        // Update existing service
        await api.patch(`/services/${editId}`, form);
        toast.success("Service updated successfully");
      } else {
        // Create new service
        await api.post("/services", form);
        toast.success("Service created successfully");
      }
      
      setOpen(false);
      fetchServices();
    } catch (error) {
      console.error("Failed to save service", error);
      toast.error(error.response?.data?.message || "Failed to save service");
    }
  };

  const deleteService = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this service?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/services/${id}`);
      toast.success("Service deleted successfully");
      fetchServices();
    } catch (error) {
      console.error("Failed to delete service", error);
      toast.error(error.response?.data?.message || "Failed to delete service");
    }
  };


  return (

    <Box sx={{ width: "80%", margin: "auto", marginTop: "120px" }}>

      <Typography variant="h6" sx={{ marginBottom: "20px" }}>
        Water Metro - Service Management
      </Typography>


      <Button
        variant="contained"
        sx={{ float: "right", marginBottom: "20px" }}
        onClick={openCreate}
      >
        + CREATE SERVICE
      </Button>


      <Table>

        <TableHead sx={{ background: "#2c75c9" }}>

          <TableRow>

            <TableCell sx={{ color: "#fff" }}>
              Route
            </TableCell>

            <TableCell sx={{ color: "#fff" }}>
              Boat
            </TableCell>

            <TableCell sx={{ color: "#fff" }}>
              Time
            </TableCell>

            <TableCell sx={{ color: "#fff" }}>
              Action
            </TableCell>

          </TableRow>

        </TableHead>


        <TableBody>

          {services.map((service) => (

            <TableRow key={service._id}>

              <TableCell>{service.routeId?.fromLocation ? `${service.routeId.fromLocation} → ${service.routeId.toLocation}` : "Unknown Route"}</TableCell>

              <TableCell>{service.boatId?.name || "Unknown Boat"}</TableCell>

              <TableCell>{service.time}</TableCell>

              <TableCell>

                <IconButton onClick={() => openEdit(service)}>
                  <EditIcon />
                </IconButton>

                <IconButton onClick={() => deleteService(service._id)}>
                  <DeleteIcon />
                </IconButton>

              </TableCell>

            </TableRow>

          ))}

        </TableBody>

      </Table>


      {/* ----------- MODAL ----------- */}

      <Modal open={open} onClose={() => setOpen(false)}>

        <Box
          sx={{
            background: "#fff",
            padding: "30px",
            width: "400px",
            margin: "150px auto",
            borderRadius: "5px"
          }}
        >

          <Typography variant="h6" sx={{ marginBottom: "20px" }}>
            {editId ? "Edit Service" : "Create Service"}
          </Typography>


          <TextField
            select
            label="Route"
            name="routeId"
            fullWidth
            sx={{ marginBottom: "15px" }}
            value={form.routeId}
            onChange={handleChange}
          >
            {routes.map((r) => (
              <MenuItem key={r._id} value={r._id}>
                {r.fromLocation} → {r.toLocation}
              </MenuItem>
            ))}
          </TextField>


          <TextField
            select
            label="Boat"
            name="boatId"
            fullWidth
            sx={{ marginBottom: "15px" }}
            value={form.boatId}
            onChange={handleChange}
          >
            {boats.map((b) => (
              <MenuItem key={b._id} value={b._id}>
                {b.name}
              </MenuItem>
            ))}
          </TextField>


          <TextField
            select
            label="Time"
            name="time"
            fullWidth
            sx={{ marginBottom: "20px" }}
            value={form.time}
            onChange={handleChange}
          >
            {times.map((t) => (
              <MenuItem key={t} value={t}>
                {t}
              </MenuItem>
            ))}
          </TextField>


          <Button
            variant="contained"
            fullWidth
            onClick={saveService}
          >
            {editId ? "Update Service" : "Save Service"}
          </Button>

        </Box>

      </Modal>

    </Box>
  );
}