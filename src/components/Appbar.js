import React from "react";
import { styled, createTheme, ThemeProvider } from "@mui/material/styles";
import { Link, useLocation, Outlet, useNavigate } from "react-router-dom";
import CssBaseline from "@mui/material/CssBaseline";
import Box from "@mui/material/Box";
import MuiAppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";

const AppBar = styled(MuiAppBar)(({ theme }) => ({
  zIndex: theme.zIndex.drawer + 1,
}));

const mdTheme = createTheme();

function Appbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const isRecipeDetails = /^\/recipe\/\d+/.test(location.pathname);

  return (
    <ThemeProvider theme={mdTheme}>
      <CssBaseline />

      {isRecipeDetails ? (
        <Box
          sx={{
            backgroundColor: "#fff",
            borderBottom: "1px solid #e0e0e0",
            px: 3,
            py: 1.5,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "sticky",
            top: 0,
            zIndex: 1200,
          }}
        >
          <Button
            onClick={() => navigate("/recipes")}
            variant="outlined"
            sx={{
              textTransform: "none",
              borderRadius: "8px",
              fontWeight: 600,
              borderColor: "#d0d0d0",
              color: "#333",
              "&:hover": { borderColor: "#ff5a1f", color: "#ff5a1f" },
            }}
          >
            ← Back to Recipes
          </Button>
          <Typography variant="h6" sx={{ fontWeight: 700, color: "#ff5a1f" }}>
            Recipe Details
          </Typography>
          <Box sx={{ width: "130px" }} />
        </Box>
      ) : (
        <AppBar
          position="static"
          sx={{
            backgroundColor: "rgb(255,132,94)",
            color: "white",
          }}
        >
          <Toolbar>
            <Typography
              variant="h5"
              component="div"
              sx={{
                flexGrow: 1,
                textAlign: "center",
                fontFamily: "sans-serif",
              }}
            >
              Recipe Builder
            </Typography>
            <Box sx={{ display: "flex", gap: 2 }}>
              <Button
                color="inherit"
                component={Link}
                to="/recipes"
                sx={{
                  borderBottom:
                    location.pathname === "/recipes"
                      ? "2px solid white"
                      : "none",
                }}
              >
                Recipes
              </Button>
            </Box>
          </Toolbar>
        </AppBar>
      )}
      <Box
        component="main"
        sx={{
          backgroundColor: (theme) =>
            theme.palette.mode === "light"
              ? theme.palette.grey[100]
              : theme.palette.grey[900],
          flexGrow: 1,
          minHeight: "100vh",
          p: 3,
        }}
      >
        <Outlet />
      </Box>
    </ThemeProvider>
  );
}

export default Appbar;
