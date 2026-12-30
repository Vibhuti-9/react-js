import { Link } from 'react-router-dom';
export default function PaymentCancel() {
  return <main className="container empty-state"><p className="eyebrow">Payment cancelled</p><h1>Your bag is still waiting</h1><p>You have not been charged.</p><Link className="btn-primary-custom" to="/checkout">Try again</Link></main>;
}