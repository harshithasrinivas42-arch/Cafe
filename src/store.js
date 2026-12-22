
// Import configureStore from Redux Toolkit
import { configureStore } from "@reduxjs/toolkit";

// Import cartReducer from CartSlice
import cartReducers from "./CartSlice"

// Create Redux store
const store = configureStore({

    // Store all reducers here
    reducer: {

        // Create cart as the name of the cart state
        // cartReducers handles cart-related operations
        cart: cartReducers

    }
});

// Export store to use it in the application
export default store;
