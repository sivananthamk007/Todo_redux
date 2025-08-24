import { createSlice } from '@reduxjs/toolkit';
const initialState = [];
const CustomerSlice = createSlice({
    name: "customer",
    initialState,
    reducers: {
        add_Customer(state, action) {
            if (action.payload !== "") {
                state.push(action.payload)
            }
        },

        delete_customer(state, action) {
            const deleteIndex = action.payload;
            return (
                state.filter((val, index) =>
                    index !== deleteIndex)
            )
        }

    }
});

export const { add_Customer, delete_customer } = CustomerSlice.actions
export default CustomerSlice.reducer
