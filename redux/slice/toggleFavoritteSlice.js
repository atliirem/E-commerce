// src/slice/toggleFavoritteSlice.js
import { createSlice } from "@reduxjs/toolkit";
import { toggleFavoritte } from "../../api/favoriteThunks";

const toggleFavoritteSlice = createSlice({
  name: "toggleFavoritte",
  initialState: {
    data: undefined,
    isLoading: false,
    status: undefined,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(toggleFavoritte.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(toggleFavoritte.fulfilled, (state, action) => {
        state.isLoading = false;
        state.data = action.payload;
        state.status = "success";
      })
      .addCase(toggleFavoritte.rejected, (state, action) => {
        state.isLoading = false;
        state.status = action.error?.message ?? "error";
      });
  },
});

export default toggleFavoritteSlice.reducer;
