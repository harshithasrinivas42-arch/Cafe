
import React from "react";

// Import CSS file for Home page styling
import "./Home.css";

// Import addToCart action from CartSlice
import { addToCart } from "./CartSlice";

// Import useDispatch to send actions to Redux store
import { useDispatch } from "react-redux";

// Import toast to display success messages
import { toast } from "react-toastify";

// Import ToastContainer to display notifications
import { ToastContainer } from "react-toastify";

// Import CSS for toast notifications
import "react-toastify/dist/ReactToastify.css";

function Home() {

  // Array containing food names, prices and images
  const foods = [
    {
      name: "Veg Burger",
      price: 99,
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700"
    },
    {
      name: "Pizza",
      price: 199,
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=700"
    },
    {
      name: "French Fries",
      price: 89,
      image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=700"
    },
    {
      name: "Sandwich",
      price: 120,
      image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=700"
    },
    {
      name: "Chocolate Cake",
      price: 150,
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=700"
    },
    {
      name: "Ice Cream",
      price: 80,
      image: "https://images.unsplash.com/photo-1501446529957-6226bd447c46?w=700"
    },
    {
      name: "Donut",
      price: 70,
      image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=700"
    },
    {
      name: "Cupcake",
      price: 90,
      image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=700"
    }
  ];

  // useDispatch is used to send actions to Redux store
  let dispatch = useDispatch();

  return (

    // Main container for Home page
    <div className="home">

      {/* Displays success notification at bottom center */}
      <ToastContainer position="bottom-center" autoClose={2000} />

      {/* Menu section starts here */}
      <section className="menu" id="menu">

        {/* Main heading of the menu */}
        <h1>Our Delicious Menu</h1>

        {/* Container to display all food cards */}
        <div className="cards">

          {/* map() displays each food item one by one */}
          {foods.map((food, index) => (

            // Creates a separate card for each food item
            <div className="card" key={index}>

              {/* Displays food image */}
              <img src={food.image} alt={food.name} />

              {/* Displays food name and price */}
              <div className="card-content">
                <h2>{food.name}</h2>
                <p>₹{food.price}</p>
              </div>

              {/* Button to add selected food item to cart */}
              <button onClick={() => {

                // Sends selected food item to Redux cart
                dispatch(addToCart(food));

                // Displays success message after adding food
                toast.success(`${food.name} added to cart successfully!`);

              }}>
                Add to Cart
              </button>

            </div>
          ))}
        </div>
      </section>

      {/* Footer section of the Home page */}
      <footer>

        {/* Displays copyright information */}
        <p>© 2026 Sweet Cafe | Made with Love ❤️</p>

      </footer>

    </div>
  );
}

// Export Home component to use in other files
export default Home;