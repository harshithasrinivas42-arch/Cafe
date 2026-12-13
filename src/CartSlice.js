
import { createSlice } from "@reduxjs/toolkit";

let cartSlice = createSlice({
    name: "cart",
    initialState: [],

    reducers: {
        addToCart: (state, action) => {
            let existingItem = state.find(
                item => item.name === action.payload.name
            );

            if (existingItem) {
                existingItem.quantity += 1;
            }
            else {
                let finalObject = {
                    ...action.payload,
                    quantity: 1
                };

                state.push(finalObject);
            }
        },

        removeFromCart: (state, action) => {
            let existingItem = state.find(
                item => item.name === action.payload
            );

            if (existingItem) {
                if (existingItem.quantity > 1) {
                    existingItem.quantity -= 1;
                }
                else {
                    return state.filter(
                        item => item.name !== action.payload
                    );
                }
            }
        }
    }
});

export const { addToCart, removeFromCart } = cartSlice.actions;

export default cartSlice.reducer;
