import React from "react";
import {
  Box,
  Chip,
  TextField,
  InputAdornment,
  Button,
  Card,
  CardContent,
  CardMedia,
  Typography,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const filters = [
  "All",
  "Leafy Green Recipes",
  "Salads",
  "International Favorites",
  "15 minute recipes",
  "20 minute recipes",
  "30 minute recipes",
  "3 Step Recipes",
];

export default function Recipes() {
  const navigate = useNavigate();
  const [selectedFilter, setSelectedFilter] = React.useState("All");
  const recipes = useSelector((state) => state.recipes.recipeslist);
  const filteredRecipes = recipes.filter((r) => {
    if (selectedFilter === "All") return true;

    if (selectedFilter === "Salads")
      return r.category.toLowerCase().includes("salad");

    if (selectedFilter === "Leafy Green Recipes") {
      const title = r.title.toLowerCase();
      const category = r.category.toLowerCase();
      return (
        category.includes("leafy") ||
        title.includes("pudina") ||
        title.includes("moong") ||
        title.includes("coconut") ||
        title.includes("palak")
      );
    }
    if (selectedFilter === "International Favorites")
      return [
        "korean",
        "asian",
        "american",
        "continental",
        "italian",
        "thai",
      ].includes(r.cuisine.toLowerCase());
    if (selectedFilter === "15 minute recipes") return parseInt(r.time) <= 15;
    if (selectedFilter === "20 minute recipes") return parseInt(r.time) <= 20;
    if (selectedFilter === "30 minute recipes") return parseInt(r.time) <= 30;
    if (selectedFilter === "3 Step Recipes") return parseInt(r.time) <= 3;

    return true;
  });

  return (
    <Box sx={{ p: 3, backgroundColor: "#FAF7F2", minHeight: "100vh" }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 2,
          mb: 3,
        }}
      >
        <TextField
          variant="outlined"
          placeholder="Search recipes"
          sx={{
            width: "60%",
            backgroundColor: "white",
            borderRadius: "50px",
            "& fieldset": { border: "none" },
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon color="disabled" />
              </InputAdornment>
            ),
          }}
        />
        <Button
          variant="contained"
          sx={{
            borderRadius: "30px",
            backgroundColor: "#FF845E",
            px: 4,
            textTransform: "none",
            fontWeight: "bold",
          }}
        >
          Search
        </Button>
      </Box>
      <Box
        sx={{
          display: "flex",
          gap: 2,
          flexWrap: "wrap",
          justifyContent: "center",
          mb: 4,
        }}
      >
        {filters.map((f) => (
          <Chip
            key={f}
            label={f}
            clickable
            onClick={() => setSelectedFilter(f)}
            sx={{
              fontWeight: selectedFilter === f ? "bold" : 400,
              backgroundColor:
                selectedFilter === f ? "#FF845E" : "rgba(0,0,0,0.05)",
              color: selectedFilter === f ? "#fff" : "#000",
            }}
          />
        ))}
      </Box>

      <Typography variant="h5" fontWeight="bold" mb={2}>
        {selectedFilter} Recipes
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: 3,
        }}
      >
        {filteredRecipes.length > 0 ? (
          filteredRecipes.map((r) => (
            <Card
              key={r.id}
              sx={{
                borderRadius: "16px",
                overflow: "hidden",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                backgroundColor: "white",
                display: "flex",
                flexDirection: "column",
                height: "auto",
              }}
            >
              <Box sx={{ position: "relative" }}>
                <CardMedia
                  component="img"
                  image={r.image}
                  alt={r.title}
                  sx={{
                    height: 200,
                    width: "100%",
                    objectFit: "cover",
                  }}
                />
                <Box
                  sx={{
                    position: "absolute",
                    top: 8,
                    left: 8,
                    backgroundColor:
                      r.type === "Veg"
                        ? "#4CAF50"
                        : r.type === "Vegan"
                        ? "#81C784"
                        : "#F44336",
                    color: "white",
                    borderRadius: "12px",
                    fontSize: "12px",
                    px: 1.2,
                    py: 0.2,
                  }}
                >
                  {r.type}
                </Box>
                <Box
                  sx={{
                    position: "absolute",
                    top: 8,
                    right: 8,
                    backgroundColor: "#FF845E",
                    color: "white",
                    borderRadius: "12px",
                    fontSize: "12px",
                    px: 1.2,
                    py: 0.2,
                  }}
                >
                  {r.time}
                </Box>
              </Box>

              <CardContent
                sx={{
                  flexGrow: 1,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-start",
                  gap: 1,
                  pt: 1.5,
                }}
              >
                <Box>
                  <Typography variant="subtitle1" fontWeight="bold">
                    {r.title}
                  </Typography>

                  <Box
                    sx={{ display: "flex", gap: 1, flexWrap: "wrap", my: 0.5 }}
                  >
                    <Chip
                      label={r.cuisine}
                      size="small"
                      sx={{ backgroundColor: "#EFE9E1" }}
                    />
                    <Chip
                      label={r.category}
                      size="small"
                      sx={{ backgroundColor: "#EFE9E1" }}
                    />
                  </Box>
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mt: 0.5,
                  }}
                >
                  <Typography variant="body2" color="text.secondary">
                    Ready in {r.time}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="#FF845E"
                    sx={{ fontWeight: "bold", cursor: "pointer" }}
                    onClick={() => navigate(`/recipe/${r.id}`)} 
                  >
                    View Recipe →
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          ))
        ) : (
          <Typography variant="body1" color="text.secondary">
            No recipes found for "{selectedFilter}"
          </Typography>
        )}
      </Box>
    </Box>
  );
}
