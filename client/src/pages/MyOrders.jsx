import { Link } from 'react-router-dom';
import { FiPackage } from 'react-icons/fi';

const demoOrders = [
  { _id: 'TH-10042', createdAt: '2026-12-18', status: 'Delivered', total: 2499 },
];

export default function MyOrders() {
  return <main className="container section-block"><div className="page-heading"><p className="eyebrow">Purchase history</p><h1>My orders</h1></div>{demoOrders.length ? <div className="orders-list">{demoOrders.map((order) => <Link className="order-card" to={`/orders/${order._id}`} key={order._id}><FiPackage /><div><strong>Order #{order._id}</strong><p>{order.createdAt}</p></div><span className="status-pill">{order.status}</span><strong>₹{order.total}</strong></Link>)}</div> : <p>No orders yet.</p>}</main>;
}