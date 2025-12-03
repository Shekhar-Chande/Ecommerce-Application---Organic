import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cartItems: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,

  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;
      const existingItems = state.cartItems.find(
        (items) => items._id == product._id
      );

      if (existingItems) {
        existingItems.quantity += 1;
      } else {
        state.cartItems.push({ ...product, quantity: 1 });
      }
    },

    removeFromCart: (state, action) => {
        const productId = action.payload;
        state.cartItems = state.cartItems.filter((item) => item._id !== productId);
    },

    clearCart: (state, action) => {
        state.cartItems = [];
    },
  },
});

export const { addToCart } = cartSlice.actions;
export default cartSlice.reducer;
