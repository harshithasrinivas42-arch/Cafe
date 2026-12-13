import React from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from "react-router-dom";

import "./App.css";

import Home from "./Home";
import Veg from "./Veg";
import Nonveg from "./Nonveg";
import Desserts from "./Desserts";
import { useSelector } from "react-redux";
import Cart from "./Cart";
import AboutUs from "./AboutUs";
function App() {
  let cartItems = useSelector (globalState => globalState.cart); 
  return (
    <BrowserRouter>

      <div className="app">

        <nav className="navbar">
          <h2>☕ Cafe Delight</h2>

          <div>
            <Link to="/home">Home</Link>
            <Link to="/veg">Veg</Link>
            <Link to="/nonveg">Non-Veg</Link>
            <Link to="/desserts">Desserts</Link>
            <Link to="/aboutus">Aboutus</Link>
            <Link to="/cart">Cart ({cartItems.length})</Link>
          </div>
        </nav>

        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/veg" element={<Veg/>} />
          <Route path="/nonveg" element={<Nonveg/>} />
          <Route path="/desserts" element={<Desserts/>} />
          <Route path="/aboutus" element={<AboutUs/>} />
          
          <Route path="/cart" element={<Cart/>} />
        </Routes>
      </div>

    </BrowserRouter>
  );
}

export default App;