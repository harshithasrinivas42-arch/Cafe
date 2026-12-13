
import React from "react";
import "./AboutUs.css";

function AboutUs() {
  return (
    <div className="about-container">

      <h1>About Sweet Cafe ☕</h1>

      <p className="about-welcome">Welcome to Sweet Cafe!</p>

      <p>
        Sweet Cafe is a place where delicious food meets happiness.
        We offer fresh and tasty vegetarian dishes, non-vegetarian
        dishes and delicious desserts.
      </p>

      <p>
        Our goal is to provide fresh food, great taste and
        excellent service to every customer.
      </p>

      <h2>Why Choose Sweet Cafe?</h2>

      <div className="about-cards">

        <div className="about-card">
          <img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500" alt="Fresh Burger" />
          <h3>Fresh Food</h3>
          <p>Freshly prepared and delicious food.</p>
        </div>

        <div className="about-card">
          <img src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500" alt="Chocolate Cake" />
          <h3>Tasty Desserts</h3>
          <p>Enjoy our delicious cakes and desserts.</p>
        </div>

        <div className="about-card">
          <img src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500" alt="Cafe Coffee" />
          <h3>Best Experience</h3>
          <p>Enjoy great coffee and wonderful service.</p>
        </div>

      </div>

      <h2>Thank You for Visiting Sweet Cafe!</h2>

    </div>
  );
}

export default AboutUs;