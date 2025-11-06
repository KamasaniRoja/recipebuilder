/* eslint-disable import/no-anonymous-default-export */
import { useRoutes } from "react-router-dom";
import Recipes from "../pages/Recipes";
import { RecipeDetails } from "../pages/RecipeDetails";

import Appbar from "../components/Appbar";

export default function () {
  return useRoutes([
    {
      path: "/",
      element: <Appbar />,
      children: [
        {
          path: "recipes",
          element: <Recipes />,
        },
        { path: "recipe/:id", element: <RecipeDetails /> },
      ],
    },
  ]);
}
