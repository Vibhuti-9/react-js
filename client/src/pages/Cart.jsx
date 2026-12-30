import { Link } from 'react-router-dom';
import { useCart } from '../context/useCart';

export default function Cart() {
  const { items, subtotal, updateQuantity, removeItem } = useCart();
  if (!items.length) return <main className="container empty-state"><h1>Your bag is empty</h1><p>Discover pieces designed to be lived in.</p><Link className="btn-primary-custom" to="/products">Continue shopping</Link></main>;
  return (
    <main className="container section-block">
      <div className="page-heading"><p className="eyebrow">Your selection</p><h1>Shopping bag</h1></div>
      <div className="row g-5">
        <div className="col-lg-8">{items.map((item) => (
          <div className="cart-row" key={`${item._id}-${item.size}`}>
            <img src={item.image || item.images?.[0]?.url} alt={item.name} />
            <div className="cart-row-info"><h3>{item.name}</h3><p>{item.size} · {item.color}</p><strong>₹{item.price}</strong></div>
            <div className="quantity"><button onClick={() => updateQuantity(item._id, item.size, item.quantity - 1)}>−</button><span>{item.quantity}</span><button onClick={() => updateQuantity(item._id, item.size, item.quantity + 1)}>+</button></div>
            <button className="remove-link" onClick={() => removeItem(item._id, item.size)}>Remove</button>
          </div>
        ))}</div>
        <aside className="col-lg-4"><div className="order-summary"><h3>Order summary</h3><div><span>Subtotal</span><strong>₹{subtotal}</strong></div><div><span>Shipping</span><strong>{subtotal >= 1500 ? 'Free' : '₹99'}</strong></div><hr /><div className="total"><span>Total</span><strong>₹{subtotal >= 1500 ? subtotal : subtotal + 99}</strong></div><Link className="btn-primary-custom w-100" to="/checkout">Proceed to checkout</Link></div></aside>
      </div>
    </main>
  );
}