import { configureStore } from "@reduxjs/toolkit";
import recipeReducer from "./slices/recipeSlice";
import favoriteReducer from "./slices/favouriteSlice";

export const store = configureStore({
  reducer: {
    recipe: recipeReducer,
    favorite: favoriteReducer, 
  },
});

export default store;
