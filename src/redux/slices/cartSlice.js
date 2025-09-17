import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name:'cart',
    initialState:[],
    reducers:{
        // add
        addToCart:(state,action)=>{
            const existingProduct = state?.find(item=>item.id==action.payload.id)
            if(existingProduct){
             existingProduct.quantity++
             existingProduct.totalPrice=existingProduct.quantity*existingProduct.price
            //  remaning products
            const remainingProducts = state.filter(item=>item.id!=existingProduct.id)
          state =   [...remainingProducts,existingProduct]

            }else{
                state.push({...action.payload,quantity:1,totalPrice:action.payload.price})
            }
        },
        // remove
        removeCartItem:(state,action)=>{
            return state.filter(item=>item.id!=action.payload)
        },
        // increment
        incrementQuantity:(state,action)=>{
        const existingProduct = state?.find(item=>item.id==action.payload)
        existingProduct.quantity++
        existingProduct.totalPrice = existingProduct.quantity*existingProduct.price
        const remainingProducts = state?.filter(item=>item.id!=action.payload)
        state=[...remainingProducts,existingProduct]
        },
        // decrement
        decrementQuantity:(state,action)=>{
        const existingProduct = state?.find(item=>item.id==action.payload)
        existingProduct.quantity--
        existingProduct.totalPrice = existingProduct.quantity*existingProduct.price
        const remainingProducts = state?.filter(item=>item.id!=action.payload)
        state=[...remainingProducts,existingProduct]
        },
        // emptycart
        emptyCart:(state)=>{
            return state=[]
        }
         
    }
})
export const {addToCart,removeCartItem,incrementQuantity,decrementQuantity,emptyCart} = cartSlice.actions
export default cartSlice.reducer