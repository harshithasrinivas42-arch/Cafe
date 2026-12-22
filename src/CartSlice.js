
import { createSlice } from "@reduxjs/toolkit";

// createSlice is used to create a Redux slice for managing cart data
let cartSlice = createSlice({
    name: "cart", // Name of the slice
    initialState: [], // Initially, the cart is empty

    // Reducers contain functions to perform cart operations
    reducers: {

        // Adds a new item to the cart
        addToCart: (state, action) => {

           // Check whether the item already exists in the cart
           let existingItem = state.find( item => item.name === action.payload.name)

            if(existingItem)
            {
                // If item exists, increase its quantity by 1
                existingItem.quantity += 1;
            }
            else{
                // If item is new, add it with quantity 1
                let finalObject = {...action.payload,quantity:1};
                state.push(finalObject);
            }
        },

        // Removes an item from the cart
        removeFromCart: (state, action) => {

          // Find the position of the selected item
          let itemindex = state.findIndex( (item) => item.name === action.payload.name);

          // Check whether the item is found
          if (itemindex != -1) {
            // Remove the item from the cart
            state.splice(itemindex, 1);
          }
        },

        // Increases the quantity of an item
        incrementQuantity: (state, action) => {

          // Find the selected item's position
          let itemindex = state.findIndex( (item) => item.name === action.payload.name);

          if (itemindex != -1) {
            // Increase quantity by 1
            state[itemindex].quantity += 1;
          }
        },

        // Decreases the quantity of an item
        decrementQuantity: (state, action) => {

          // Find the selected item's position
          let itemindex = state.findIndex( (item) => item.name === action.payload.name);

          if (itemindex != -1) {
            // Decrease quantity by 1
            state[itemindex].quantity -= 1;
          }
        },

        // Clears all items from the cart
        clearCart: (state) => (
          state = []
        )
    }
});

// Export all actions so they can be used in components
export const {addToCart, removeFromCart, incrementQuantity, decrementQuantity, clearCart} = cartSlice.actions;

// Export the reducer to connect it with the Redux store
export default cartSlice.reducer
