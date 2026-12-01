
import React from "react";

function Services() {
  const services = [
    {
      icon: "🌱",
      title: "Plant Sales",
      description:
        "We provide indoor, outdoor, fruit and medicinal plants."
    },
    {
      icon: "🌳",
      title: "Garden Design",
      description:
        "We help you create beautiful gardens for homes and offices."
    },
    {
      icon: "🌿",
      title: "Plant Care",
      description:
        "Get useful guidance for watering, soil and plant maintenance."
    },
    {
      icon: "🌺",
      title: "Flower Plants",
      description:
        "Explore colorful flowering plants for your garden."
    },
    {
      icon: "🪴",
      title: "Indoor Plants",
      description:
        "Decorate your home with attractive indoor plants."
    },
    {
      icon: "🍃",
      title: "Gardening Advice",
      description:
        "Learn simple tips to grow and maintain healthy plants."
    }
  ];

  return (
    <section className="services-section">
      <p className="subtitle">WHAT WE PROVIDE</p>

      <h1>Our <span>Services</span></h1>

      <p className="section-description">
        We provide quality plants and gardening services
        to make your surroundings greener.
      </p>

      <div className="services-container">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <div className="service-icon">
              {service.icon}
            </div>

            <h2>{service.title}</h2>

            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;
