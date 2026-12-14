import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./components/Homepage";
import AboutUs from "./components/aboutus";
import KnowYourJourney from "./components/knowyourjourney";

import RoutePage from "./components/RoutePage";
import BoatPage from "./components/BoatPage";
import ServicePage from "./components/ServicePage";
import LeavePage from "./components/LeavePage";

import AdminEmployees from "./components/AdminEmployees";
import AdminDashboard from "./components/admindashboard";
import AdminNotificationPage from "./components/AdminNotificationPage";

import Login from "./components/Login";
import Register from "./components/Register";

import PrivateRoute from "./components/hoc/PrivateRoute";

import { UserProvider } from "./context/useUser.hook.jsx";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";

import { Box } from "@mui/material";

function App() {

  const queryClient = new QueryClient();

  return (
    <Router>

      <QueryClientProvider client={queryClient}>

        <UserProvider>

          <Navbar />

          {/* Page Layout */}
          <Box
            sx={{
              width: "100%",
              minHeight: "100vh",
              display: "flex",
              flexDirection: "column"
            }}
          >

            {/* Push content below navbar */}
            <Box sx={{ height: "80px" }} />

            {/* Main Pages */}
            <Box sx={{ flex: 1 }}>

              <Routes>

                {/* PUBLIC ROUTES */}
                <Route path="/" element={<Home />} />
                <Route path="/aboutus" element={<AboutUs />} />
                <Route path="/knowyourjourney" element={<KnowYourJourney />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />


                {/* ADMIN + EMPLOYEE ROUTES */}

                <Route
                  path="/route"
                  element={
                    <PrivateRoute allowedRoles={["admin","employee"]}>
                      <RoutePage />
                    </PrivateRoute>
                  }
                />

                <Route
                  path="/service"
                  element={
                    <PrivateRoute allowedRoles={["admin","employee"]}>
                      <ServicePage />
                    </PrivateRoute>
                  }
                />

                <Route
                  path="/boat"
                  element={
                    <PrivateRoute allowedRoles={["admin","employee"]}>
                      <BoatPage />
                    </PrivateRoute>
                  }
                />

                <Route
                  path="/leave"
                  element={
                    <PrivateRoute allowedRoles={["admin","employee"]}>
                      <LeavePage />
                    </PrivateRoute>
                  }
                />


                {/* ADMIN ONLY ROUTES */}

                <Route
                  path="/employees"
                  element={
                    <PrivateRoute allowedRoles={["admin"]}>
                      <AdminEmployees />
                    </PrivateRoute>
                  }
                />

                <Route
                  path="/notification"
                  element={
                    <PrivateRoute allowedRoles={["admin"]}>
                      <AdminNotificationPage />
                    </PrivateRoute>
                  }
                />

                <Route
                  path="/admin"
                  element={
                    <PrivateRoute allowedRoles={["admin"]}>
                      <AdminDashboard />
                    </PrivateRoute>
                  }
                />

              </Routes>

            </Box>

            {/* Footer */}
            <Footer />

          </Box>

        </UserProvider>

        <Toaster />

      </QueryClientProvider>

    </Router>
  );
}

export default App;