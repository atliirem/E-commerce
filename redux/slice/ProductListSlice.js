// src/store/slice/productListSlice.js
import { createSlice } from "@reduxjs/toolkit";
import { getProductList } from "../../api";

const initialState = {
  data: [],
  image_path: "",
  isLoading: false,
  status: "",
};

const productListSlice = createSlice({
  name: "productList",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getProductList.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getProductList.fulfilled, (state, action) => {
        state.isLoading = false;
        state.data = action.payload?.data || [];
        state.image_path = action.payload?.image_path || "";
        state.status = action.payload?.status || "success";
      })
      .addCase(getProductList.rejected, (state, action) => {
        state.isLoading = false;
        state.status = action.error?.message || "error";
      });
  },
});

export default productListSlice.reducer;
