
import { createSlice } from "@reduxjs/toolkit";
import { getBasket } from "../../api";

export const getBasketSlice = createSlice({
  name: "getBasket",
  initialState: {
    data: undefined,
    status: undefined,
    isLoading: false,
    base_url: undefined,
  },
  reducers: {}, // reducers boşsa bile bırak
  extraReducers: (builder) => {
    builder
      .addCase(getBasket.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getBasket.fulfilled, (state, action) => {
        state.isLoading = false;
        state.data = action.payload.data;
        state.status = action.payload.status;
        state.base_url = action.payload.image_path;
      })
      .addCase(getBasket.rejected, (state, action) => {
        state.isLoading = false;
        state.status = action.error?.message ?? "error";
      });
  },
});

export default getBasketSlice.reducer;
