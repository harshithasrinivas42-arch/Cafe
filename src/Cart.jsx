
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { addToCart, removeFromCart } from "./CartSlice";

function Cart() {
    const cartItems = useSelector(state => state.cart);
    const dispatch = useDispatch();

    return (
        <div style={{ textAlign: "center" }}>
            <h1>My Cart 🛒</h1>

            <div style={{
                display: "flex",
                justifyContent: "center",
                flexWrap: "wrap",
                gap: "20px"
            }}>

                {cartItems.map((item, index) => (
                    <div key={index} style={{
                        width: "250px",
                        padding: "15px",
                        border: "1px solid gray",
                        borderRadius: "12px"
                    }}>

                        <img
                            src={item.image}
                            alt={item.name}
                            style={{ width: "100%", height: "150px", objectFit: "cover" }}
                        />

                        <h2>{item.name}</h2>
                        <h3>Price: ₹{item.price}</h3>

                        <button onClick={() => dispatch(removeFromCart(item.name))}>
                            -
                        </button>

                        <b style={{ margin: "15px" }}>
                            {item.quantity}
                        </b>

                        <button onClick={() => dispatch(addToCart(item))}>
                            +
                        </button>

                        <h3>
                            Subtotal: ₹{Number(String(item.price).replace(/[^\d.]/g, "")) * item.quantity}
                        </h3>

                    </div>
                ))}
            </div>

            <h2>
                Total Items: {
                    cartItems.reduce((total, item) => total + item.quantity, 0)
                }
            </h2>

            <h2>
                Total Price: ₹{
                    cartItems.reduce(
                        (total, item) =>
                            total + Number(String(item.price).replace(/[^\d.]/g, "")) * item.quantity,
                        0
                    )
                }
            </h2>

            {cartItems.length === 0 && <h2>Your Cart is Empty!</h2>}
        </div>
    );
}

export default Cart;
