import { configureStore, combineReducers } from "@reduxjs/toolkit";
import logger from "redux-logger";
import firstCategoriesReducer from "./slice/firstCategorySlice";
import secondCategoriesReducer from "./slice/secondCategorySlice";
import homePageReducer from "./slice/HomeSlice";
import ProductDetailReducer from "./slice/productDetailSlice";
import productListReducer from "./slice/ProductListSlice";
import addBasketReducer from "./slice/addBasketSlice";
import getBasketReducer from "./slice/getBasketSlice";
import getRemoveFromCartReducer from "./slice/removeFromCartSlice";
import getUpdateCartReducer from "./slice/updateCartSlice";

import authenticationReducer from "./slice/authenticationSlice";
import toggleFavoritteReducer from "./slice/toggleFavoritteSlice";
import favoritteReducer from "./slice/favoritteSlice";

const reducer = combineReducers({
  firstCategories: firstCategoriesReducer,
  secondCategories: secondCategoriesReducer,
  HomePage: homePageReducer,
  productDetail: ProductDetailReducer,
  productList: productListReducer,
  addBasket: addBasketReducer,
  getBasket: getBasketReducer,
  getRemoveFromCart: getRemoveFromCartReducer,
  getUpdateCart: getUpdateCartReducer,
  authentication: authenticationReducer, 
toggleFavoritte: toggleFavoritteReducer,
  favoritte: favoritteReducer,
  


});

export const store = configureStore({
  reducer,
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(logger),
});
