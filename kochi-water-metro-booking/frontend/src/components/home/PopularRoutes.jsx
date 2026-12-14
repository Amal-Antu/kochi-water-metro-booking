import { Box, Typography, Paper } from "@mui/material";
import { getData } from "../../utils/demoDB";

function PopularRoutes() {

  const routes = getData("routes") || [];

  return (

    <Box
      sx={{
        py: 10,
        background: "linear-gradient(90deg,#3a7bd5,#00d2ff)",
        textAlign: "center"
      }}
    >

      <Typography variant="h4" sx={{ fontWeight: "bold", mb: 1 }}>
        Popular Water Metro Routes
      </Typography>

      <Typography sx={{ opacity: 0.9, mb: 5 }}>
        Discover some of the commonly used water metro routes.
      </Typography>

      {routes.length === 0 ? (

        /* EMPTY STATE */

        <Paper
          sx={{
            width: "600px",
            margin: "auto",
            padding: 5,
            borderRadius: "12px",
            textAlign: "center",
            boxShadow: "0 8px 20px rgba(0,0,0,0.15)"
          }}
        >

          <Typography variant="h6" sx={{ mb: 1 }}>
            No Routes Available
          </Typography>

          <Typography color="text.secondary">
            Routes will appear here once they are added by the administrator.
          </Typography>

        </Paper>

      ) : (

        /* ROUTE CARDS */

        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            gap: 3,
            flexWrap: "wrap"
          }}
        >

          {routes.slice(0,3).map((route) => (

            <Paper
              key={route.id}
              sx={{
                width: "260px",
                padding: 3,
                borderRadius: "12px",
                textAlign: "center",
                boxShadow: "0 8px 20px rgba(0,0,0,0.15)"
              }}
            >

              <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                {route.from}
              </Typography>

              <Typography sx={{ fontSize: "22px", my: 1 }}>
                →
              </Typography>

              <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                {route.to}
              </Typography>

              <Typography sx={{ mt: 2, color: "#1976d2", fontWeight: "bold" }}>
                ₹ {route.fare}
              </Typography>

            </Paper>

          ))}

        </Box>

      )}

    </Box>

  );
}

export default PopularRoutes;