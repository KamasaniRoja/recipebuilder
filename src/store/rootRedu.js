import { combineReducers } from "@reduxjs/toolkit";
import recipes from "./recipeSlice";

const createReducer = (asyncReducers) =>
  combineReducers({
    recipes,
    ...asyncReducers,
  });
export default createReducer;
