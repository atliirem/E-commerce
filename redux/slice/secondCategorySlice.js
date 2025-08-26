import { createSlice } from "@reduxjs/toolkit";
import { getSecondCategories } from "../../api";

export const getSecondCategoriesSlice = createSlice({
  name: "secondCategories",
  initialState: {
    data: undefined,
    status: undefined,
    isLoading: false,
    base_url: undefined,
  
  },
  reducers: {}, // reducers boşsa bile bırak
  extraReducers: (builder) => {
    builder
      .addCase(getSecondCategories.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getSecondCategories.fulfilled, (state, action) => {
        state.isLoading = false;
        state.data = action.payload.data;
        state.status = action.payload.status;
        state.base_url = action.payload.image_path;
      })
      .addCase(getSecondCategories.rejected, (state, action) => {
        state.isLoading = false;
        state.status = action.error?.message ?? "error";
      });
  },
});

export default getSecondCategoriesSlice.reducer;
