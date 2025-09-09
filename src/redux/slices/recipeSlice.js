import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  recipes: [],   
};

const recipeSlice = createSlice({
  name: "recipe",
  initialState,
  reducers: {
    addRecipe: (state, action) => {
      state.recipes.push(action.payload);
    },
    updateRecipe: (state, action) => {
      const index = state.recipes.findIndex(r => r.id === action.payload.id);
      if (index !== -1) state.recipes[index] = action.payload;
    },
    deleteRecipe: (state, action) => {
      state.recipes = state.recipes.filter(r => r.id !== action.payload);
    },
  },
});

export const { addRecipe, updateRecipe, deleteRecipe } = recipeSlice.actions;
export default recipeSlice.reducer;
