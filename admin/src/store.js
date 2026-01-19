import { configureStore } from "@reduxjs/toolkit";
import { addressApi } from "./api/addressApi";
import { adminApi } from "./api/adminApi";
import { attributesApi } from "./api/attributesApi";
import { authApi } from "./api/authApi";
import { brandApi } from "./api/brandApi";
import { cartApi } from "./api/cartApi";
import { categoryApi } from "./api/categoryApi";
import { couponApi } from "./api/couponApi";
import { discountApi } from "./api/discountApi";
import { merchantApi } from "./api/merchantApi";
import { contactApi } from "./api/contactApi";
import { wishlistApi } from "./api/wishlistApi";
import { userApi } from "./api/userApi";
import { subcategoryApi } from "./api/subcategoryApi";
import { roleApi } from "./api/roleApi";
import { reviewApi } from "./api/reviewApi";
import { productApi } from "./api/productApi";
import { orderApi } from "./api/orderApi";

export const store = configureStore({
  reducer: {
    [addressApi.reducerPath]: addressApi.reducer,
    [adminApi.reducerPath]: adminApi.reducer,
    [attributesApi.reducerPath]: attributesApi.reducer,
    [authApi.reducerPath]: authApi.reducer,
    [brandApi.reducerPath]: brandApi.reducer,
    [cartApi.reducerPath]: cartApi.reducer,
    [categoryApi.reducerPath]: categoryApi.reducer,
    [couponApi.reducerPath]: couponApi.reducer,
    [discountApi.reducerPath]: discountApi.reducer,
    [merchantApi.reducerPath]: merchantApi.reducer,
    [contactApi.reducerPath]: contactApi.reducer,
    [wishlistApi.reducerPath]: wishlistApi.reducer,
    [userApi.reducerPath]: userApi.reducer,
    [subcategoryApi.reducerPath]: subcategoryApi.reducer,
    [roleApi.reducerPath]: roleApi.reducer,
    [reviewApi.reducerPath]: reviewApi.reducer,
    [productApi.reducerPath]: productApi.reducer,
    [orderApi.reducerPath]: orderApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      addressApi.middleware,
      adminApi.middleware,
      attributesApi.middleware,
      authApi.middleware,
      brandApi.middleware,
      cartApi.middleware,
      categoryApi.middleware,
      couponApi.middleware,
      discountApi.middleware,
      merchantApi.middleware,
      contactApi.middleware,
      wishlistApi.middleware,
      userApi.middleware,
      subcategoryApi.middleware,
      roleApi.middleware,
      reviewApi.middleware,
      productApi.middleware,
      orderApi.middleware
    ),
  devTools: process.env.NODE_ENV !== "production",
});

export default store;
