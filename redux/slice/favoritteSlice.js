// src/slice/favoritteSlice.js
import { createSlice } from "@reduxjs/toolkit";
import { getFavoritte } from "../../api/favoriteThunks";

const favoritteSlice = createSlice({
  name: "favoritte",
  initialState: {
    data: [],
    isLoading: false,
    status: undefined,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getFavoritte.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getFavoritte.fulfilled, (state, action) => {
        state.isLoading = false;
        state.data = action.payload?.data || [];
        state.status = "success";
      })
      .addCase(getFavoritte.rejected, (state, action) => {
        state.isLoading = false;
        state.status = action.error?.message ?? "error";
      });
  },
});

export default favoritteSlice.reducer;
