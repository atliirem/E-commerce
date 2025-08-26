import { createSlice } from "@reduxjs/toolkit";
import { getSliders } from "../../api";

export const getSlidersSlice = createSlice({
  name: "sliders",
  initialState: {
    data: undefined,
    status: undefined,
    isLoading: false,
    base_url: undefined,
  },
  reducers: {}, // reducers boşsa bile bırak
  extraReducers: (builder) => {
    builder
      .addCase(getSliders.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getSliders.fulfilled, (state, action) => {
        state.isLoading = false;
        state.data = action.payload.data;
        state.status = action.payload.status;
        state.base_url = action.payload.image_path;
      })
      .addCase(getSliders.rejected, (state, action) => {
        state.isLoading = false;
        state.status = action.error?.message ?? "error";
      });
  },
});

export default getSlidersSlice.reducer;
