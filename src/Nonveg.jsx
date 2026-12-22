
import React from "react";

// Import CSS file for styling
import "./Nonveg.css";

// Import useDispatch to send actions to Redux store
import { useDispatch } from "react-redux";

// Import addToCart action from CartSlice
import { addToCart } from "./CartSlice";

// Import Toastify CSS for notification styling
import "react-toastify/dist/ReactToastify.css";

// Import ToastContainer and toast for success messages
import { ToastContainer } from "react-toastify";
import { toast } from "react-toastify";

function Nonveg() {

  // Array containing all non-vegetarian food items
  const nonvegItems = [
    { name: "Chicken Biryani", price: "₹199", image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=700" },
    { name: "Chicken Burger", price: "₹149", image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=700" },
    { name: "Chicken Pizza", price: "₹249", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=700" },
    { name: "Chicken Wings", price: "₹179", image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=700" },
    { name: "Fish Fry", price: "₹159", image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=700" },
    { name: "Chicken Roll", price: "₹129", image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=700" },
    { name: "Chicken Tikka", price: "₹189", image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=700" },
    { name: "Grilled Chicken", price: "₹249", image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=700" },
    { name: "Mutton Biryani", price: "₹279", image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=700" },
    { name: "Chicken Fried Rice", price: "₹169", image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=700" },
    { name: "Chicken Noodles", price: "₹159", image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=700" },
    { name: "Prawn Fry", price: "₹229", image: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=700" },
    { name: "Fish Curry", price: "₹199", image: "https://images.unsplash.com/photo-1535399831218-d5bd36d1a6b3?w=700" },
    { name: "Chicken Shawarma", price: "₹139", image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=700" },
    { name: "Chicken Momos", price: "₹129", image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=700" },
    { name: "Egg Fried Rice", price: "₹119", image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=700" },
    { name: "Egg Curry", price: "₹109", image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=700" },
    { name: "Chicken Kebab", price: "₹199", image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=700" },
    { name: "Mutton Curry", price: "₹249", image: "https://images.unsplash.com/photo-1545247181-516773cae754?w=700" },
    { name: "Tandoori Chicken", price: "₹299", image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=700" }
  ];

  // useDispatch is used to send actions to Redux
  const dispatch = useDispatch();

  return (

    // Main container for Nonveg page
    <div className="nonveg">

      {/* Displays success notification at the bottom center */}
      <ToastContainer position="bottom-center" autoClose={2000} />

      {/* Heading of the non-vegetarian menu */}
      <h1>our NONVEG menu</h1>

      {/* Container to display all nonveg food cards */}
      <div className="nonveg-container">

        {/* map() displays each food item one by one */}
        {nonvegItems.map((item, index) => (

          // Creates a separate card for each food item
          <div className="nonveg-card" key={index}>

            {/* Displays food image */}
            <img src={item.image} alt={item.name} />

            {/* Displays food name and price */}
            <div className="nonveg-details">
              <h3>{item.name}</h3>
              <p>{item.price}</p>
            </div>

            {/* Button to add selected food item to cart */}
            <button onClick={() => {

              // Sends selected food item to Redux cart
              dispatch(addToCart(item));

              // Displays success message after adding item
              toast.success(`${item.name} added to cart successfully!`);

            }}>
              Add to Cart
            </button>

          </div>
        ))}

      </div>
    </div>
  );
}

// Export Nonveg component to use in other files
export default Nonveg;