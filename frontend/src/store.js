import  {configureStore}  from "@reduxjs/toolkit";
import authSlice from "./features/authSlice";
import cartReducer from "./features/cartSlice"

const organicStore = configureStore({
  reducer: {
    auth: authSlice.reducer,
    cart: cartReducer
  },
});

 export default organicStore;
