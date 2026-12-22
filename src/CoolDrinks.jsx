
import React from "react";

// Import CSS file for Cool Drinks page styling
import "./CoolDrinks.css";

// Import useDispatch to send actions to Redux store
import { useDispatch } from "react-redux";

// Import addToCart action from CartSlice
import { addToCart } from "./CartSlice";

// Import CSS for toast notification styling
import "react-toastify/dist/ReactToastify.css";

// Import toast and ToastContainer to show messages
import { toast, ToastContainer } from "react-toastify";

function CoolDrinks() {

  // Array containing all cool drinks names, prices and images
  const cooldrinkItems = [
    { name: "Coca Cola", price: "₹40", image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=700" },
    { name: "Pepsi", price: "₹40", image: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=700" },
    { name: "Sprite", price: "₹35", image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=700" },
    { name: "Fanta", price: "₹35", image: "https://images.unsplash.com/photo-1624517452488-04869289c4ca?w=700" },
    { name: "Lemon Soda", price: "₹30", image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=700" },
    { name: "Orange Juice", price: "₹60", image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=700" },
    { name: "Mango Juice", price: "₹70", image: "https://images.unsplash.com/photo-1605027990121-3b3c8c3c5f4a?w=700" },
    { name: "Apple Juice", price: "₹65", image: "https://images.unsplash.com/photo-1576673442511-7e39b6545c87?w=700" },
    { name: "Watermelon Juice", price: "₹55", image: "https://images.unsplash.com/photo-1525385133512-2f3bdd039054?w=700" },
    { name: "Pineapple Juice", price: "₹60", image: "https://images.unsplash.com/photo-1589733955941-5eeaf752f6dd?w=700" },
    { name: "Strawberry Shake", price: "₹90", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=700" },
    { name: "Chocolate Shake", price: "₹100", image: "https://images.unsplash.com/photo-1577805947697-89e18249d767?w=700" },
    { name: "Vanilla Shake", price: "₹85", image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=700" },
    { name: "Cold Coffee", price: "₹80", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=700" },
    { name: "Iced Latte", price: "₹90", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=700" },
    { name: "Blue Lagoon", price: "₹75", image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=700" },
    { name: "Mojito", price: "₹85", image: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=700" },
    { name: "Iced Tea", price: "₹50", image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=700" },
    { name: "Lassi", price: "₹60", image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=700" },
    { name: "Milkshake", price: "₹95", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=700" }
  ];

  // useDispatch is used to send actions to Redux store
  const dispatch = useDispatch();

  return (

    // Main container for Cool Drinks page
    <div className="cooldrinks">

      {/* Displays success message at the bottom of the page */}
      <ToastContainer position="bottom-center" autoClose={2000} />

      {/* Main heading of the Cool Drinks menu */}
      <h1>Our Cool Drinks Menu</h1>

      {/* Header section for cool drinks */}
      <div className="cooldrink-header">
      </div>

      {/* Container to display all cool drink cards */}
      <div className="cooldrink-container">

        {/* map() displays each cool drink one by one */}
        {cooldrinkItems.map((item, index) => (

          // Creates a separate card for each drink
          <div className="cooldrink-card" key={index}>

            {/* Displays drink image */}
            <img src={item.image} alt={item.name} />

            {/* Displays drink name and price */}
            <div className="cooldrink-details">
              <h3>{item.name}</h3>
              <p>{item.price}</p>
            </div>

            {/* Button to add selected drink to cart */}
            <button onClick={() => {

              // Sends selected drink details to Redux cart
              dispatch(addToCart(item));

              // Displays success message after adding drink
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

// Export CoolDrinks component to use in other files
export default CoolDrinks;
