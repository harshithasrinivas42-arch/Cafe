
import React from "react";
import "./Desserts.css";
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";
import 'react-toastify/dist/ReactToastify.css';
import { toast, ToastContainer } from "react-toastify";

function Desserts() {

  const dessertItems = [
    { name: "Chocolate Cake", price: "₹120", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=700" },
    { name: "Ice Cream", price: "₹80", image: "https://images.unsplash.com/photo-1501446529957-6226bd447c46?w=700" },
    { name: "Cup Cake", price: "₹60", image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=700" },
    { name: "Donut", price: "₹70", image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=700" },
    { name: "Strawberry Cake", price: "₹150", image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=700" },
    { name: "Cookies", price: "₹50", image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=700" },
    { name: "Brownie", price: "₹90", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=700" },
    { name: "Cheesecake", price: "₹160", image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=700" },
    { name: "Chocolate Donut", price: "₹85", image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=700" },
    { name: "Pancakes", price: "₹130", image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=700" },
    { name: "Waffles", price: "₹140", image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=700" },
    { name: "Macarons", price: "₹100", image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=700" },
    { name: "Chocolate Pudding", price: "₹90", image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=700" },
    { name: "Red Velvet Cake", price: "₹170", image: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=700" },
    { name: "Fruit Salad", price: "₹80", image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=700" },
    { name: "Chocolate Muffin", price: "₹75", image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=700" },
    { name: "Tiramisu", price: "₹180", image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=700" },
    { name: "Gulab Jamun", price: "₹60", image: "https://images.unsplash.com/photo-1666190094764-4e6f2f7e3f9b?w=700" },
    { name: "Strawberry Ice Cream", price: "₹95", image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=700" },
    { name: "Chocolate Pastry", price: "₹110", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=700" }
  ];

  const dispatch = useDispatch();

  return (
    <div className="desserts">
       <ToastContainer position="bottom-center" autoClose={2000} />
    <h1>our Desserts Menu</h1>
      <div className="dessert-header">
      </div>

      <div className="dessert-container">

        {dessertItems.map((item, index) => (
          <div className="dessert-card" key={index}>

            <img src={item.image} alt={item.name} />

            <div className="dessert-details">
              <h3>{item.name}</h3>
              <p>{item.price}</p>

            </div>
              <button onClick={() => {dispatch(addToCart(item));
                                       toast.success(`${item.name} added to cart successfully!`);}}>  
                             Add to Cart
                           </button>
          </div>
        ))}

      </div>
    </div>
  );
}

export default Desserts;

