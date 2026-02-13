import { useParams, Link } from 'react-router-dom';

function ProductDetails({ products, addToCart }) {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return <h1>Product not found</h1>;
  }

  return (
    <div className="container">
      <h1>{product.name}</h1>
      <img src={product.image} alt={product.name} />
      <p>{product.description}</p>
      <p>${product.price}</p>
      {product.stock ? (
        <button onClick={() => addToCart(product)}>Add to Cart</button>
      ) : (
        <span>Out of Stock</span>
      )}
      <br />
      <Link to="/">Back to Home</Link>
    </div>
  );
}

export default ProductDetails;