import ProductCard from "../components/ProductCard";

function Home({ products, addToCart }) {
  return (
    <div className="container">
      <h1>All Products</h1>

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            addToCart={addToCart}
          />
        ))}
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
