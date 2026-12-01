
import React from "react";

function WhyChooseUs() {
  const reasons = [
    {
      icon: "🌱",
      title: "Healthy Plants",
      description:
        "We offer fresh and carefully maintained plants."
    },
    {
      icon: "💰",
      title: "Affordable Prices",
      description:
        "Quality plants at reasonable and budget-friendly prices."
    },
    {
      icon: "🌳",
      title: "Wide Collection",
      description:
        "A wide variety of indoor, outdoor and fruit plants."
    },
    {
      icon: "🤝",
      title: "Customer Support",
      description:
        "We help customers with plant selection and care."
    },
    {
      icon: "🌍",
      title: "Eco Friendly",
      description:
        "We encourage green living and environmental protection."
    },
    {
      icon: "⭐",
      title: "Quality Service",
      description:
        "We focus on quality products and customer satisfaction."
    }
  ];

  return (
    <section className="why-section">
      <p className="subtitle">OUR SPECIALITY</p>

      <h1>Why <span>Choose Us?</span></h1>

      <p className="section-description">
        Discover why Green Garden Nursery is a great
        choice for your gardening journey.
      </p>

      <div className="why-container">
        {reasons.map((reason, index) => (
          <div className="why-card" key={index}>
            <div className="why-icon">
              {reason.icon}
            </div>

            <h2>{reason.title}</h2>

            <p>{reason.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WhyChooseUs;
