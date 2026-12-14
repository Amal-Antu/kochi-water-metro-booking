import { Box, Typography, Grid, Paper } from "@mui/material";
import { useState, useEffect } from "react";
import api from "../config/axiosInstance";

const AdminDashboard = () => {

  const [routes, setRoutes] = useState([]);
  const [boats, setBoats] = useState([]);
  const [services, setServices] = useState([]);
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [routesRes, boatsRes, servicesRes, employeesRes] = await Promise.all([
        api.get("/routes"),
        api.get("/boats"),
        api.get("/services"),
        api.get("/users?role=employee")
      ]);

      setRoutes(routesRes.data || []);
      setBoats(boatsRes.data.boats || []);
      setServices(servicesRes.data.services || []);
      setEmployees(employeesRes.data.users || []);
    } catch (error) {
      console.error("Failed to fetch dashboard data", error);
    }
  };

  return (

    <Box sx={{ maxWidth: "1200px", margin: "auto", mt: 10 }}>

      <Typography variant="h4" sx={{ mb: 4 }}>
        Admin Dashboard
      </Typography>

      <Grid container spacing={3}>

        <Grid item xs={12} md={3}>
          <Paper sx={{ p: 3, textAlign: "center" }}>
            <Typography variant="h6">Routes</Typography>
            <Typography variant="h4">{routes.length}</Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} md={3}>
          <Paper sx={{ p: 3, textAlign: "center" }}>
            <Typography variant="h6">Boats</Typography>
            <Typography variant="h4">{boats.length}</Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} md={3}>
          <Paper sx={{ p: 3, textAlign: "center" }}>
            <Typography variant="h6">Services</Typography>
            <Typography variant="h4">{services.length}</Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} md={3}>
          <Paper sx={{ p: 3, textAlign: "center" }}>
            <Typography variant="h6">Employees</Typography>
            <Typography variant="h4">{employees.length}</Typography>
          </Paper>
        </Grid>

      </Grid>

    </Box>
  );
};

export default AdminDashboard;