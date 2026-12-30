
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { addItem } from "./CartSlice";

const plants = [
  {
    id: 1,
    name: "Snake Plant",
    price: 250,
    category: "Air Purifying",
    image: "https://images.unsplash.com/photo-1593482892290-f54927ae2b7b?w=400"
  },
  {
    id: 2,
    name: "Peace Lily",
    price: 350,
    category: "Air Purifying",
    image: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=400"
  },
  {
    id: 3,
    name: "Areca Palm",
    price: 450,
    category: "Air Purifying",
    image: "https://images.unsplash.com/photo-1632207691143-643e2c9a3e4d?w=400"
  },
  {
    id: 4,
    name: "Spider Plant",
    price: 200,
    category: "Air Purifying",
    image: "https://images.unsplash.com/photo-1572688484438-313a6e50c333?w=400"
  },
  {
    id: 5,
    name: "Aloe Vera",
    price: 180,
    category: "Air Purifying",
    image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400"
  },
  {
    id: 6,
    name: "Rubber Plant",
    price: 400,
    category: "Air Purifying",
    image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=400"
  },
  {
    id: 7,
    name: "Money Plant",
    price: 150,
    category: "Easy Care",
    image: "https://images.unsplash.com/photo-1618220179428-22790b461013?w=400"
  },
  {
    id: 8,
    name: "ZZ Plant",
    price: 350,
    category: "Easy Care",
    image: "https://images.unsplash.com/photo-1632207691143-643e2c9a3e4d?w=400"
  },
  {
    id: 9,
    name: "Jade Plant",
    price: 220,
    category: "Easy Care",
    image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400"
  },
  {
    id: 10,
    name: "Lucky Bamboo",
    price: 280,
    category: "Easy Care",
    image: "https://images.unsplash.com/photo-1520412099551-62b6bafeb5bb?w=400"
  },
  {
    id: 11,
    name: "Pothos",
    price: 190,
    category: "Easy Care",
    image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=400"
  },
  {
    id: 12,
    name: "Succulent",
    price: 160,
    category: "Easy Care",
    image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400"
  },
  {
    id: 13,
    name: "Monstera",
    price: 550,
    category: "Decorative",
    image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=400"
  },
  {
    id: 14,
    name: "Calathea",
    price: 420,
    category: "Decorative",
    image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=400"
  },
  {
    id: 15,
    name: "Philodendron",
    price: 380,
    category: "Decorative",
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400"
  },
  {
    id: 16,
    name: "Croton",
    price: 300,
    category: "Decorative",
    image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=400"
  },
  {
    id: 17,
    name: "Bird of Paradise",
    price: 650,
    category: "Decorative",
    image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400"
  },
  {
    id: 18,
    name: "Fiddle Leaf Fig",
    price: 700,
    category: "Decorative",
    image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=400"
  }
];

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const categories = [
    "Air Purifying",
    "Easy Care",
    "Decorative"
  ];

  return (
    <div>
      <nav className="navbar">
        <h2>🌿 Paradise Nursery</h2>

        <div>
          <Link to="/">Home</Link>
          <Link to="/plants">Plants</Link>
          <Link to="/cart">🛒 Cart ({cartCount})</Link>
        </div>
      </nav>

      <h1 style={{ textAlign: "center", margin: "25px" }}>
        Our Beautiful Plants
      </h1>

      {categories.map(category => (
        <section key={category}>
          <h2 style={{ textAlign: "center", margin: "20px" }}>
            {category} Plants
          </h2>

          <div className="products">
            {plants
              .filter(plant => plant.category === category)
              .map(plant => {
                const added = cartItems.some(
                  item => item.id === plant.id
                );

                return (
                  <div className="product-card" key={plant.id}>
                    <img src={plant.image} alt={plant.name} />

                    <h3>{plant.name}</h3>

                    <p>Price: ₹{plant.price}</p>

                    <button
                      disabled={added}
                      onClick={() => dispatch(addItem(plant))}
                    >
                      {added ? "Added to Cart" : "Add to Cart"}
                    </button>
                  </div>
                );
              })}
          </div>
        </section>
      ))}
    </div>
  );
}

export default ProductList;
