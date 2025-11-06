import React from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  Box,
  Typography,
  Grid,
  Chip,
  Button,
  Card,
  CardMedia,
  Divider,
  Paper,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import PeopleIcon from "@mui/icons-material/People";

export const RecipeDetails = () => {
  const { id } = useParams();
  const recipe = useSelector((state) =>
    state.recipes.recipeslist.find((r) => r.id === Number(id))
  );

  if (!recipe) return <Typography>Recipe not found</Typography>;

  return (
    <Box sx={{ bgcolor: "#fbf8f4", minHeight: "100vh", px: 10, py: 6 }}>
      <Box sx={{ position: "relative", mb: 8 }}>
        <Box
          sx={{
            position: "absolute",
            top: 0,
            right: 0,
            width: "40%",
            maxWidth: 420,
            zIndex: 1,
          }}
        >
          <Card
            sx={{
              borderRadius: "16px",
              overflow: "hidden",
              boxShadow: "0 6px 16px rgba(0,0,0,0.1)",
            }}
          >
            <CardMedia
              component="img"
              image={recipe.image}
              alt={recipe.title}
              sx={{
                width: "100%",
                height: 340,
                objectFit: "cover",
              }}
            />
          </Card>
          <Chip
            label={recipe.time}
            sx={{
              position: "absolute",
              top: 16,
              right: 16,
              bgcolor: "#ff5a1f",
              color: "#fff",
              fontWeight: 600,
              fontSize: "0.85rem",
            }}
          />
        </Box>
        <Box sx={{ width: "55%", pr: 4 }}>
          <Typography variant="subtitle2" sx={{ color: "text.secondary" }}>
            {recipe.cuisine} • {recipe.category}
          </Typography>

          <Typography variant="h3" sx={{ fontWeight: 700, mt: 1 }}>
            {recipe.title}
          </Typography>

          {recipe.description && (
            <Typography
              sx={{ color: "text.secondary", mt: 2, lineHeight: 1.7 }}
            >
              {recipe.description}
            </Typography>
          )}

          <Box sx={{ display: "flex", alignItems: "center", gap: 3, mt: 3 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <AccessTimeIcon fontSize="small" />
              <Typography>{recipe.time}</Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <PeopleIcon fontSize="small" />
              <Typography>{recipe.servings || "2"} servings</Typography>
            </Box>
            <Chip
              label={recipe.type}
              color={
                recipe.type === "Veg"
                  ? "success"
                  : recipe.type === "Non-Veg"
                  ? "error"
                  : "warning"
              }
              variant="outlined"
              sx={{ fontWeight: 600 }}
            />
          </Box>

          <Button
            variant="contained"
            sx={{
              mt: 4,
              bgcolor: "#ff5a1f",
              textTransform: "none",
              fontWeight: 600,
              fontSize: "1rem",
              borderRadius: "12px",
              px: 3,
              py: 1.2,
              boxShadow: "0 3px 10px rgba(255,90,31,0.3)",
              "&:hover": { bgcolor: "#ff7b42" },
            }}
          >
            Cook with Upliance 2.0
          </Button>
        </Box>
      </Box>
      <Grid container spacing={4} sx={{ mt: 8 }}>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, borderRadius: "16px", bgcolor: "#fff" }}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
              Ingredients
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <List dense>
              {recipe.ingredients?.map((ing, i) => (
                <ListItem key={i} sx={{ py: 0.5 }}>
                  <ListItemText
                    primaryTypographyProps={{ fontSize: "0.95rem" }}
                    primary={ing}
                  />
                </ListItem>
              ))}
            </List>
          </Paper>
        </Grid>
        <Grid item xs={12} md={8}>
          <Box>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
              Instructions
            </Typography>
            <Divider sx={{ mb: 2 }} />
            {recipe.instructions?.map((step) => (
              <Paper
                key={step.step}
                sx={{
                  p: 3,
                  mb: 2,
                  borderLeft: "5px solid #ff5a1f",
                  borderRadius: "12px",
                  bgcolor: "#fff",
                }}
              >
                <Typography sx={{ fontWeight: 600, fontSize: "1rem" }}>
                  {step.step}. {step.title}
                </Typography>
                <Typography sx={{ color: "text.secondary", mt: 1 }}>
                  {step.desc}
                </Typography>
              </Paper>
            ))}
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};
