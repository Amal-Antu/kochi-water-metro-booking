import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Button,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  IconButton
} from "@mui/material";

import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";

import CreateRouteModal from "./CreateRouteModal";
import EditRouteModal from "./EditRouteModel";

import api from "../config/axiosInstance";
import toast from "react-hot-toast";
import { useUser } from "../context/useUser.hook.jsx";

function RoutePage() {

  const { user } = useUser();

  const [routes, setRoutes] = useState([]);
  const [openCreate, setOpenCreate] = useState(false);
  const [editData, setEditData] = useState(null);

  const fetchRoutes = async () => {
    const res = await api.get("/routes");
    setRoutes(res.data);
  };

  useEffect(() => {
    fetchRoutes();
  }, []);

  const refresh = () => {
    fetchRoutes();
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/routes/${id}`);
      toast.success("Route deleted successfully");
      refresh();
    } catch (error) {
      console.error("Route delete failed", error);
      toast.error(error.response?.data?.message || "Failed to delete route");
    }
  };

  return (

    <Box sx={{ maxWidth: "1200px", margin: "auto", mt: 12 }}>

      {/* PAGE HEADER */}

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3
        }}
      >

        <Typography variant="h5">
          Water Metro - Routes
        </Typography>

        {/* ADMIN ONLY CREATE BUTTON */}

        {user?.role === "admin" && (

          <Button
            variant="contained"
            onClick={() => setOpenCreate(true)}
          >
            + CREATE ROUTE
          </Button>

        )}

      </Box>


      {/* ROUTE TABLE */}

      <Table>

        <TableHead sx={{ background: "#1976d2" }}>

          <TableRow>

            <TableCell sx={{ color: "white" }}>
              From Location
            </TableCell>

            <TableCell sx={{ color: "white" }}>
              To Location
            </TableCell>

            <TableCell sx={{ color: "white" }}>
              Fare (Rs)
            </TableCell>

            {user?.role === "admin" && (
              <TableCell sx={{ color: "white" }}>
                Action
              </TableCell>
            )}

          </TableRow>

        </TableHead>


        <TableBody>

          {routes.map((route) => (

            <TableRow key={route._id}>

              <TableCell>
                {route.fromLocation}
              </TableCell>

              <TableCell>
                {route.toLocation}
              </TableCell>

              <TableCell>
                {route.fare}
              </TableCell>


              {/* ADMIN CONTROLS */}

              {user?.role === "admin" && (

                <TableCell>

                  <IconButton
                    onClick={() => setEditData(route)}
                  >
                    <EditIcon />
                  </IconButton>

                  <IconButton
                    onClick={() => handleDelete(route._id)}
                  >
                    <DeleteIcon />
                  </IconButton>

                </TableCell>

              )}

            </TableRow>

          ))}

        </TableBody>

      </Table>


      {/* CREATE ROUTE MODAL */}

      <CreateRouteModal
        open={openCreate}
        handleClose={() => {
          setOpenCreate(false);
          refresh();
        }}
      />


      {/* EDIT ROUTE MODAL */}

      {editData && (

        <EditRouteModal
          editData={editData}
          handleClose={() => {
            setEditData(null);
            refresh();
          }}
        />

      )}

    </Box>

  );
}

export default RoutePage;