import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) =>
        setProducts(data.products.filter((p) => p.price >= 10))
      )
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="App">
      <h2>🛒 Products</h2>

      {/* Products Grid */}
      <div className="card-container">
        {products.map((prod) => (
          <div className="card" key={prod.id}>
            {/* Thumbnail opens in new tab */}
            <a
              href={prod.thumbnail}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={prod.thumbnail}
                alt={prod.title}
                className="thumb"
              />
            </a>

            <h4>{prod.title}</h4>
            <p className="category">{prod.category}</p>

            <p className="price">₹ {prod.price}</p>
            <p className="rating">⭐ {prod.rating}</p>

            <p className="info">🚚 Standard Delivery</p>
            <p className="info">↩️ 7 Days Return</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
