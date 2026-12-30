import { useParams, Link } from 'react-router-dom';

export default function OrderDetails() {
  const { id } = useParams();
  return <main className="container section-block"><div className="page-heading"><p className="eyebrow">Order details</p><h1>#{id}</h1></div><div className="order-detail"><div className="order-tracker"><span className="active">Confirmed</span><span className="active">Shipped</span><span className="active">Delivered</span></div><p>Placed on 18 December 2026</p><p><strong>Status:</strong> Delivered</p><p><strong>Estimated delivery:</strong> 23 December 2026</p><Link className="btn-primary-custom" to="/orders">Back to orders</Link></div></main>;
}