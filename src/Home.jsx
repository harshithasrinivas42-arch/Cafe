
import React from "react";
import "./Home.css";
import { addToCart } from "./CartSlice";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Home() {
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
let dispatch = useDispatch();
  return (
    <div className="home">
          <ToastContainer position="bottom-center" autoClose={2000} />

      <section className="menu" id="menu">
        <h1>Our Delicious Menu</h1>

        <div className="cards">
          {foods.map((food, index) => (
            <div className="card" key={index}>

              <img src={food.image} alt={food.name} />

              <div className="card-content">
                <h2>{food.name}</h2>
                <p>₹{food.price}</p>
                </div>
                  <button onClick={() => {dispatch(addToCart(food));
                                           toast.success(`${food.name} added to cart successfully!`);}}>  
                                 Add to Cart
                               </button>
                 
            </div>
          ))}
        </div>
      </section>

      <footer>
        <p>© 2026 Sweet Cafe | Made with Love ❤️</p>
      </footer>

    </div>
  );
}

export default Home;
