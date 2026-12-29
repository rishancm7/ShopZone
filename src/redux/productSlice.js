
import { createSlice } from "@reduxjs/toolkit";
import initialProducts from "../data/products";

const productSlice = createSlice({
  name: "products",

  initialState: initialProducts,

  reducers: {
    // Add Product
    addProduct: (state, action) => {
      state.push({
        ...action.payload,
        id: Date.now(),
      });
    },

    // Update Product
    updateProduct: (state, action) => {
      const { id, updatedData } = action.payload;

      const index = state.findIndex(
        (product) => product.id === Number(id)
      );

      if (index !== -1) {
        state[index] = {
          ...state[index],
          ...updatedData,
        };
      }
    },

    // Delete Product
    deleteProduct: (state, action) => {
      return state.filter(
        (product) => product.id !== Number(action.payload)
      );
    },
  },
});

export const {
  addProduct,
  updateProduct,
  deleteProduct,
} = productSlice.actions;

export default productSlice.reducer;
