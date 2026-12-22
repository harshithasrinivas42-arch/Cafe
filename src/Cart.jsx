
import React from "react";
import { useSelector, useDispatch } from "react-redux";

// Import cart actions from CartSlice
import { addToCart, clearCart, decrementQuantity, incrementQuantity, removeFromCart } from "./CartSlice";

// Import Toastify to display notification messages
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Import CSS file for cart styling
import './Cart.css';

// Import QRCode to generate UPI payment QR code
import QRCode from "react-qr-code";

function Cart() {

    // Get cart items from Redux store
    const cartItems = useSelector(state => state.cart);

    // useDispatch is used to send actions to Redux
    const dispatch = useDispatch();

    // Calculate the total quantity of all cart items
    const totalItems = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    // Calculate the total price of all cart items
    const totalPrice = cartItems.reduce(
        (total, item) => {
            // Convert the price into a number by removing symbols
            const price = Number(
                String(item.price).replace(/[^\d.]/g, "")
            );

            // Multiply price by quantity and add to total
            return total + (price * item.quantity);
        },
        0
    );

    return (
        <div className="cart-container">

            {/* Display cart heading */}
            <h1 className="cart-title">My Cart 🛒</h1>

            <div className="cart-items">

                 {/* Display toast notifications */}
                 <ToastContainer position="top-right" autoClose={5000} />

                 {/* Button to clear all cart items */}
                 <button className="clear-cart-btn"
                            onClick={() => {
                                // Dispatch clearCart action
                                dispatch(clearCart());

                                // Display success information
                                toast.info(
                                    `Cart cleared successfully!`
                                );
                            }}
                        >
                            Clear Cart
                        </button>

                {/* Display each cart item using map() */}
                {cartItems.map((item, index) => (

                    <div className="cart-card" key={item.id || index}>

                        {/* Display product image */}
                        <img
                            src={item.image}
                            alt={item.name}
                            className="cart-image"
                        />

                        {/* Display product name */}
                        <h2>{item.name}</h2>

                        {/* Display product price */}
                        <h3 className="cart-price">
                            Price: ₹{item.price}
                        </h3>

                        {/* Display product quantity */}
                        <p>Quantity: {item.quantity}</p>

                        {/* Button to add one more item */}
                        <button
                            className="add-btn"
                            onClick={() => dispatch(addToCart(item))}
                        >
                            Add +
                        </button>

                        {/* Button to remove the product from cart */}
                        <button
                            className="remove-btn"
                            onClick={() => {
                                // Dispatch removeFromCart action
                                dispatch(removeFromCart(item));

                                // Display removal notification
                                toast.error(
                                    `Product ${item.name} removed from cart successfully!`
                                );
                            }}
                        >
                            Remove
                        </button>

                        {/* Button to decrease item quantity */}
                         <button
                            className="decrement-btn"
                            onClick={() => {
                                // Dispatch decrementQuantity action
                                dispatch(decrementQuantity(item));

                                // Display quantity update notification
                                toast.info(
                                    `Product ${item.name} quantity updated!`
                                );
                            }}
                        >
                            -1
                        </button>

                        {/* Calculate and display subtotal for this product */}
                        <h3 className="cart-subtotal">
                            Subtotal: ₹{
                                Number(
                                    String(item.price).replace(/[^\d.]/g, "")
                                ) * item.quantity
                            }
                        </h3>

                    </div>

                ))}

            </div>

            {/* Check whether the cart is empty */}
            {cartItems.length === 0 ? (

                // Display message when cart has no items
                <h2 className="empty-cart">
                    Your Cart is Empty!
                </h2>

            ) : (

                // Display order summary when cart has items
                <div className="order-summary">

                    <h2>Order Summary</h2>

                    {/* Display total number of items */}
                    <h3>
                        Total Items: {totalItems}
                    </h3>

                    {/* Display total cart price */}
                    <h1>
                        Total Price: ₹{totalPrice}
                    </h1>

                    {/* Display payment amount */}
                    <h4>Scan UPI QR to Pay ₹{totalPrice.toFixed(2)}</h4>

                    {/* Generate UPI payment QR code */}
                    <QRCode value={`upi://pay?pa=8466931044@ybl&pn=harshithaStore&am=${totalPrice.toFixed(2)}&cu=INR`} />

                    {/* Display UPI ID */}
                    <p>UPI ID: merchant@upi</p>

                </div>

            )}

        </div>
    );
}

// Export Cart component
export default Cart;