import { Link } from 'react-router-dom';
import { FiCheck } from 'react-icons/fi';
export default function PaymentSuccess() {
  return <main className="container empty-state success-state"><div className="success-icon"><FiCheck /></div><p className="eyebrow">Order confirmed</p><h1>Thank you for your order</h1><p>We have sent a confirmation to your email.</p><Link className="btn-primary-custom" to="/orders">View your order</Link></main>;
}