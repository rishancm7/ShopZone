
import { configureStore } from "@reduxjs/toolkit";
import productReducer from "./productSlice";

// Load products from localStorage
const savedProducts = JSON.parse(
  localStorage.getItem("products")
);

export const store = configureStore({
  reducer: {
    products: productReducer,
  },
  preloadedState: savedProducts
    ? { products: savedProducts }
    : undefined,
});

// Save products whenever Redux state changes
store.subscribe(() => {
  const products = store.getState().products;
  localStorage.setItem("products", JSON.stringify(products));
});
