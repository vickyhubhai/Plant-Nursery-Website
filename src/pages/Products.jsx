
import React from "react";

function Products() {
  const products = [
    {
      name: "Rose Plant",
      price: "₹150",
      category: "Flower Plant",
      image:
        "https://images.unsplash.com/photo-1494972308805-463bc619d34e"
    },
    {
      name: "Money Plant",
      price: "₹100",
      category: "Indoor Plant",
      image:
        "https://images.unsplash.com/photo-1501004318641-b39e6451bec6"
    },
    {
      name: "Aloe Vera",
      price: "₹120",
      category: "Medicinal Plant",
      image:
        "https://images.unsplash.com/photo-1509423350716-97f9360b4e09"
    },
    {
      name: "Fruit Plant",
      price: "₹250",
      category: "Fruit Plant",
      image:
        "https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e"
    },
    {
      name: "Snake Plant",
      price: "₹180",
      category: "Indoor Plant",
      image:
        "https://images.unsplash.com/photo-1593482892290-f54927ae2b30"
    },
    {
      name: "Green Garden Plant",
      price: "₹200",
      category: "Outdoor Plant",
      image:
        "https://images.unsplash.com/photo-1485955900006-10f4d324d411"
    }
  ];

  return (
    <section className="products-section">
      <p className="subtitle">OUR COLLECTION</p>

      <h1>Our <span>Products</span></h1>

      <div className="products-container">
        {products.map((product, index) => (
          <div className="product-card" key={index}>
            <div className="product-image">
              <img
                src={product.image}
                alt={product.name}
              />
            </div>

            <div className="product-info">
              <p>{product.category}</p>

              <h2>{product.name}</h2>

              <h3>{product.price}</h3>

              <button
                className="product-btn"
                onClick={() =>
                  alert(product.name + " selected!")
                }
              >
                Buy Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Products;
