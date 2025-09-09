import { createSlice } from "@reduxjs/toolkit";
import Swal from "sweetalert2";

const initialState = {
  favorites: [],
};

const favoriteSlice = createSlice({
  name: "favorite",
  initialState,
  reducers: {
    addFavorite: (state, action) => {
      const recipe = action.payload;
      state.favorites.push(recipe);
      Swal.fire("Added!", "Recipe added to favorites❤️", "success");
    },
    removeFavorite: (state, action) => {
      const id = action.payload;
      state.favorites = state.favorites.filter((item) => item.id !== id);
      Swal.fire("Removed!", "Recipe removed from favorites💔", "success");
    },
  },
});

export const { addFavorite, removeFavorite } = favoriteSlice.actions;
export default favoriteSlice.reducer;
