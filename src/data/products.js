
import React from 'react';

function Products() {
  const products = [
    {
      name: 'Rose Plant',
      price: '₹150',
      image: 'https://images.unsplash.com/photo-1494972308805-463bc619d34e?w=600'
    },
    {
      name: 'Money Plant',
      price: '₹100',
      image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=600'
    },
    {
      name: 'Aloe Vera',
      price: '₹120',
      image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=600'
    },
    {
      name: 'Fruit Plant',
      price: '₹250',
      image: 'https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?w=600'
    },
    {
      name: 'Indoor Plant',
      price: '₹180',
      image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600'
    },
    {
      name: 'Flower Plant',
      price: '₹200',
      image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600'
    }
  ];

  return (
    <section className="page-section">
      <h1>Our Products</h1>
      <p>Explore our beautiful collection of nursery plants.</p>

      <div className="products-grid">
        {products.map((product, index) => (
          <div className="product-card" key={index}>
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>{product.price}</p>
            <button onClick={() => alert('Thank you for choosing ' + product.name)}>
              Buy Now
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Products;
