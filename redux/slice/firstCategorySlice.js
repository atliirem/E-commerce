import { createSlice } from "@reduxjs/toolkit";
import { getFirstCategories } from "../../api";

export const getFirstCategoriesSlice = createSlice({
  name: "firstCategories",
  initialState: {
    data: undefined,
    status: undefined,
    isLoading: false,
    base_url: undefined,
  },
  reducers: {}, // reducers boşsa bile bırak
  extraReducers: (builder) => {
    builder
      .addCase(getFirstCategories.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getFirstCategories.fulfilled, (state, action) => {
        state.isLoading = false;
        state.data = action.payload.data;
        state.status = action.payload.status;
        state.base_url = action.payload.image_path;
      })
      .addCase(getFirstCategories.rejected, (state, action) => {
        state.isLoading = false;
        state.status = action.error?.message ?? "error";
      });
  },
});

export default getFirstCategoriesSlice.reducer;
