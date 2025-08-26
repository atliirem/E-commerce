import { createSlice } from "@reduxjs/toolkit";
import { getProductDetail, getSliders } from "../../api";


export const getProductDetailSlice = createSlice({
  name: "productDetail",
  initialState: {
    data: undefined,
    status: undefined,
    isLoading: false,
    base_url: undefined,
    image_path: undefined,
    images: [],
  },
  reducers: {}, // reducers boşsa bile bırak
  extraReducers: (builder) => {
    builder
      .addCase(getProductDetail.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getProductDetail.fulfilled, (state, action) => {
        state.isLoading = false;
        state.data = action.payload.data;
        state.images= action.payload?.images;
        state.image_path= action.payload?.image_path;
        state.status = action.payload.status;
        state.base_url = action.payload.image_path;
        if (state.images.length > 0) {
    state.data.img_url = state.images[0]; }
      })
      .addCase(getProductDetail.rejected, (state, action) => {
        state.isLoading = false;
        state.status = action.error?.message ?? "error";
      });
  },
});

export default getProductDetailSlice.reducer;
