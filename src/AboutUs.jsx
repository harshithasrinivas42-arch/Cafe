
import React from "react";

// Import CSS file for About Us page styling
import "./AboutUs.css";

// AboutUs component
function AboutUs() {
  return (
    <div className="about-container">

      {/* Main heading of About Us page */}
      <h1>About Sweet Cafe ☕</h1>

      {/* Welcome message */}
      <p className="about-welcome">Welcome to Sweet Cafe!</p>

      {/* Introduction about Sweet Cafe */}
      <p>
        Sweet Cafe is a place where delicious food meets happiness.
        We offer fresh and tasty vegetarian dishes, non-vegetarian
        dishes and delicious desserts.
      </p>

      {/* Goal of Sweet Cafe */}
      <p>
        Our goal is to provide fresh food, great taste and
        excellent service to every customer.
      </p>

      {/* Heading for cafe special features */}
      <h2>Why Choose Sweet Cafe?</h2>

      {/* Container for displaying feature cards */}
      <div className="about-cards">

        {/* First card - Fresh Food */}
        <div className="about-card">

          {/* Display fresh burger image */}
          <img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500" alt="Fresh Burger" />

          <h3>Fresh Food</h3>

          {/* Description about fresh food */}
          <p>Freshly prepared and delicious food.</p>
        </div>

        {/* Second card - Tasty Desserts */}
        <div className="about-card">

          {/* Display chocolate cake image */}
          <img src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500" alt="Chocolate Cake" />

          <h3>Tasty Desserts</h3>

          {/* Description about desserts */}
          <p>Enjoy our delicious cakes and desserts.</p>
        </div>

        {/* Third card - Best Experience */}
        <div className="about-card">

          {/* Display coffee image */}
          <img src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2087?w=500" alt="Cafe Coffee" />

          <h3>Best Experience</h3>

          {/* Description about customer experience */}
          <p>Enjoy great coffee and wonderful service.</p>
        </div>

      </div>

      {/* Thank you message at the bottom of the page */}
      <h2>Thank You for Visiting Sweet Cafe!</h2>

    </div>
  );
}

// Export AboutUs component
export default AboutUs;