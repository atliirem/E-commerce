
import { createSlice } from "@reduxjs/toolkit";
import { addBasket } from "../../api";

export const addBasketSlice = createSlice({
  name: "addBasket",
  initialState: {
    data: undefined,
    status: undefined,
    isLoading: false,
    base_url: undefined,
  },
  reducers: {}, // reducers boşsa bile bırak
  extraReducers: (builder) => {
    builder
      .addCase(addBasket.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(addBasket.fulfilled, (state, action) => {
        state.isLoading = false;
        state.data = action.payload.data;
        state.status = action.payload.status;
        state.base_url = action.payload.image_path;
      })
      .addCase(addBasket.rejected, (state, action) => {
        state.isLoading = false;
        state.status = action.error?.message ?? "error";
      });
  },
});

export default addBasketSlice.reducer;
