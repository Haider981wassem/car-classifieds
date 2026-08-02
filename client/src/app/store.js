import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import adReducer from "../features/ads/adSlice";
import categoryReducer from "../features/categories/categorySlice";
import cityReducer from "../features/cities/citySlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    ads: adReducer,
    categories: categoryReducer,
    cities: cityReducer,
  },
});
