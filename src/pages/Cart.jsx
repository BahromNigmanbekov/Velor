export default function Cart({ cart, setCart }) {
  const remove = (id) => {
    setCart(cart.filter((p) => p.id !== id));
  };

  const increase = (id) => {
    setCart(
      cart.map((p) =>
        p.id === id ? { ...p, qty: p.qty + 1 } : p
      )
    );
  };

  const decrease = (id) => {
    setCart(
      cart.map((p) =>
        p.id === id && p.qty > 1
          ? { ...p, qty: p.qty - 1 }
          : p
      )
    );
  };

  return (
    <div className="page">
      <h2>Cart</h2>

      {cart.map((p) => (
        <div key={p.id} className="cart-item">
          <p>{p.name}</p>
          <p>${p.price}</p>

          <div>
            <button onClick={() => decrease(p.id)}>-</button>
            {p.qty}
            <button onClick={() => increase(p.id)}>+</button>
          </div>

          <button onClick={() => remove(p.id)}>Remove</button>
        </div>
      ))}

      <h3>
        Total: $
        {cart.reduce((a, c) => a + c.price * c.qty, 0)}
      </h3>
    </div>
  );
}