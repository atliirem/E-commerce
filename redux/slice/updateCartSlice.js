
import { createSlice } from "@reduxjs/toolkit";
import { updateCart } from "../../api";

export const updateCartSlice = createSlice({
  name: "updateCart",
  initialState: {
    data: undefined,
    status: undefined,
    isLoading: false,
    base_url: undefined,
  },
  reducers: {}, // reducers boşsa bile bırak
  extraReducers: (builder) => {
    builder
      .addCase(updateCart.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateCart.fulfilled, (state, action) => {
        state.isLoading = false;
        state.data = action.payload.data;
        state.status = action.payload.status;
        state.base_url = action.payload.image_path;
      })
      .addCase(updateCart.rejected, (state, action) => {
        state.isLoading = false;
        state.status = action.error?.message ?? "error";
      });
  },
});

export default updateCartSlice.reducer;
