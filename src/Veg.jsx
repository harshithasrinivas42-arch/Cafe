
import React from "react";
import "./Veg.css";
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";
import { ToastContainer } from "react-toastify";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Veg() {

  const vegItems = [
    { name: "Veg Burger", price: "₹99", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700" },
    { name: "Veg Pizza", price: "₹199", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=700" },
    { name: "French Fries", price: "₹79", image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=700" },
    { name: "Veg Sandwich", price: "₹89", image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=700" },
    { name: "Paneer Roll", price: "₹129", image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=700" },
    { name: "Veg Biryani", price: "₹149", image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=700" },
    { name: "Masala Dosa", price: "₹80", image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=700" },
    { name: "Idli Sambar", price: "₹60", image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=700" },
    { name: "Veg Noodles", price: "₹110", image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=700" },
    { name: "Pasta", price: "₹140", image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=700" },
    { name: "Paneer Butter Masala", price: "₹180", image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=700" },
    { name: "Veg Manchurian", price: "₹120", image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=700" },
    { name: "Spring Rolls", price: "₹100", image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=700" },
    { name: "Pav Bhaji", price: "₹90", image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=700" },
    { name: "Chole Bhature", price: "₹130", image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=700" },
    { name: "Veg Fried Rice", price: "₹120", image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=700" },
    { name: "Paneer Tikka", price: "₹160", image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=700" },
    { name: "Cheese Sandwich", price: "₹110", image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=700" },
    { name: "Veg Momos", price: "₹90", image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=700" },
    { name: "Mushroom Curry", price: "₹170", image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=700" }
  ];

  const dispatch = useDispatch();

  return (
    
    <div className="veg-page">
    <ToastContainer position="bottom-center" autoClose={2000} />
      <h1>OuR VEG MeNu</h1>
      <div className="food-container">

        {vegItems.map((item, index) => (
          <div className="food-card" key={index}>

            <img src={item.image} alt={item.name} />

            <div className="food-details">
              <h3>{item.name}</h3>
              <p className="food-price">{item.price}</p>
            </div>
            <button onClick={() => {dispatch(addToCart(item));
							toast.success(`${item.name} added to cart successfully!`);}}>  
		Add to Cart
	</button>

          </div>
       )) }
      </div>
    </div>
  );
}

export default Veg;