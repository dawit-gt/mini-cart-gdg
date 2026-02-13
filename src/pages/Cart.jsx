function Cart({ cart, setCart, removeFromCart, updateQuantity, total }) {

  const increase = (id) => {
    updateQuantity(id, cart.find(item => item.id === id).quantity + 1);
  };

  const decrease = (id) => {
    const item = cart.find(item => item.id === id);
    if (item.quantity > 1) {
      updateQuantity(id, item.quantity - 1);
    }
  };

  if (cart.length === 0) {
    return <h2 className="empty">Your cart is empty</h2>;
  }

  return (
    <div className="container">
      <h1>Your Cart</h1>

      {cart.map(item => (
        <div key={item.id} className="cart-item">
          <h3>{item.name}</h3>
          <p>Price: ${item.price}</p>
          <p>Quantity: {item.quantity}</p>

          <div className="buttons">
            <button onClick={() => increase(item.id)}>+</button>
            <button onClick={() => decrease(item.id)}>-</button>
            <button onClick={() => removeFromCart(item.id)}>
              Remove
            </button>
          </div>
        </div>
      ))}

      <h2>Total: ${total}</h2>
    </div>
  );
}

export default Cart;
