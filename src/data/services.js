
import React from 'react';

function Services() {
  const services = [
    {
      icon: '🌱',
      title: 'Plant Sales',
      description: 'We provide indoor, outdoor, flowering and medicinal plants.'
    },
    {
      icon: '🌿',
      title: 'Garden Maintenance',
      description: 'We help maintain beautiful gardens with proper plant care.'
    },
    {
      icon: '🌳',
      title: 'Landscape Design',
      description: 'We create beautiful green spaces for homes and offices.'
    },
    {
      icon: '🪴',
      title: 'Indoor Plant Setup',
      description: 'We decorate homes and offices with attractive indoor plants.'
    },
    {
      icon: '🌻',
      title: 'Plant Care Advice',
      description: 'We provide guidance about watering, sunlight and soil.'
    },
    {
      icon: '🍃',
      title: 'Organic Gardening',
      description: 'We encourage natural and eco-friendly gardening methods.'
    }
  ];

  return (
    <section className="page-section">
      <h1>Our Services</h1>
      <p>We provide quality services to make your surroundings greener.</p>

      <div className="services-grid">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <div className="service-icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;
