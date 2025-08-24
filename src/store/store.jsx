import { configureStore } from "@reduxjs/toolkit";
import CustomerSlice from "../slices/CustomerSlice"
export const Store = configureStore({
    devtools: true,
    reducer: {
        customer: CustomerSlice
    }

})