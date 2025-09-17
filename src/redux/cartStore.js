import { configureStore } from "@reduxjs/toolkit";
import productReducer from './slices/productSlice'
import wishlistReducer from './slices/wishlistSlice'
import cartSlice from './slices/cartSlice'

const cartStore = configureStore({
  reducer: {
    productReducer: productReducer,
    wishlistReducer: wishlistReducer,
    cartReducer:cartSlice
  }
})

export default cartStore
