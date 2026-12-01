
import React from "react";

function About() {
  return (
    <section className="about-section">
      <div className="about-content">
        <p className="subtitle">WELCOME TO GREEN GARDEN</p>

        <h1>
          About <span>Our Nursery</span>
        </h1>

        <p>
          Green Garden Nursery is a beautiful place for plant
          lovers. We provide different varieties of indoor,
          outdoor, fruit and medicinal plants.
        </p>

        <div className="about-box">
          <h2>🌱 Our Vision</h2>
          <p>
            To create a green and healthy environment
            for future generations.
          </p>
        </div>

        <div className="about-box">
          <h2>🌿 Our Mission</h2>
          <p>
            To provide healthy plants and encourage
            people to protect nature.
          </p>
        </div>

        <div className="about-box">
          <h2>💚 Our Values</h2>
          <p>
            Quality, sustainability, customer satisfaction
            and environmental protection.
          </p>
        </div>
      </div>

      <div className="about-image">
        <img
          src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e"
          alt="Beautiful green forest"
        />
      </div>
    </section>
  );
}

export default About;
