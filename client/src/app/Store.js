import {configureStore} from "@reduxjs/toolkit"
import apiSlice from "./api"
import authSlice from "../app/authSlice"
import {setupListeners} from "@reduxjs/toolkit/query"
const Store=configureStore({
    reducer:{
        [apiSlice.reducerPath]:apiSlice.reducer, 
          auth:authSlice
    },
    middleware:(getDefaultMiddleware)=>
        getDefaultMiddleware().concat(apiSlice.middleware),
    devTools:false
})
export default Store
setupListeners(Store.dispatch)