import { useState } from 'react';
import ProductCard from "../components/ProductCard";

function Home({ products, addToCart }) {
  const [search, setSearch] = useState('');

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>All Products</h1>
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="product-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              addToCart={addToCart}
            />
          ))
        ) : (
          <p>No products found</p>
        )}
      </div>
    </div>
  );
}

export default Home;

const products = [
  {
    id: 1,
    name: "Phone",
    image: "/phone.png",
  },
  {
    id: 2,
    name: "Laptop",
    image: "/laptop.png",
  },
  {
    id: 3,
    name: "Headphone",
    image: "/headphone.png",
  },
];
