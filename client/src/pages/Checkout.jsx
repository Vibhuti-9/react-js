import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/useCart';

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart();
  const [placed, setPlaced] = useState(false);
  const navigate = useNavigate();
  const placeOrder = (event) => {
    event.preventDefault();
    setPlaced(true);
    clearCart();
    setTimeout(() => navigate('/payment-success'), 700);
  };
  return (
    <main className="container section-block">
      <div className="page-heading"><p className="eyebrow">Secure checkout</p><h1>Delivery details</h1></div>
      <form className="row g-5 checkout-form" onSubmit={placeOrder}>
        <div className="col-lg-7">
          <div className="form-panel"><h3>Contact</h3><input required placeholder="Email address" type="email" /><h3 className="mt-4">Shipping address</h3><div className="row g-3"><div className="col-md-6"><input required placeholder="First name" /></div><div className="col-md-6"><input required placeholder="Last name" /></div><div className="col-12"><input required placeholder="Street address" /></div><div className="col-md-6"><input required placeholder="City" /></div><div className="col-md-6"><input required placeholder="Postal code" /></div></div></div>
        </div>
        <aside className="col-lg-5"><div className="order-summary"><h3>Your order</h3>{items.map((item) => <div key={item._id}><span>{item.name} × {item.quantity}</span><strong>₹{item.price * item.quantity}</strong></div>)}<hr /><div className="total"><span>Total</span><strong>₹{subtotal >= 1500 ? subtotal : subtotal + 99}</strong></div><button className="btn-primary-custom w-100" disabled={placed}>{placed ? 'Placing order...' : 'Place order'}</button></div></aside>
      </form>
    </main>
  );
}