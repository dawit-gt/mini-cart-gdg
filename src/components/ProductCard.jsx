import { Link } from "react-router-dom";

function ProductCard({ product, addToCart }) {
  return (
    <div className="card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p>${product.price}</p>
      <p className="description">{product.description}</p>
      {product.stock ? (
        <button onClick={() => addToCart(product)}>Add to Cart</button>
      ) : (
        <span>Out of Stock</span>
      )}
      <br />
      <Link to={`/product/${product.id}`}>View Details</Link>
    </div>
  );
}

export default ProductCard;
