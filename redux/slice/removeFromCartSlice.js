
import { createSlice } from "@reduxjs/toolkit";
import { removeFromCart } from "../../api";

export const removeFromCartSlice = createSlice({
  name: "removeFromCart",
  initialState: {
    data: undefined,
    status: undefined,
    isLoading: false,
    base_url: undefined,
  },
  reducers: {}, // reducers boşsa bile bırak
  extraReducers: (builder) => {
    builder
      .addCase(removeFromCart.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(removeFromCart.fulfilled, (state, action) => {
        state.isLoading = false;
        state.data = action.payload.data;
        state.status = action.payload.status;
        state.base_url = action.payload.image_path;
      })
      .addCase(removeFromCart.rejected, (state, action) => {
        state.isLoading = false;
        state.status = action.error?.message ?? "error";
      });
  },
});

export default removeFromCartSlice.reducer;
