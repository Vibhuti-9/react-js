import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { useWishlist } from '../context/useWishlist';

export default function Wishlist() {
  const { items } = useWishlist();
  if (!items.length) return <main className="container empty-state"><h1>Your wishlist is empty</h1><Link className="btn-primary-custom" to="/products">Explore products</Link></main>;
  return <main className="container section-block"><div className="page-heading"><p className="eyebrow">Saved pieces</p><h1>Wishlist</h1></div><div className="row g-4">{items.map((product) => <div className="col-sm-6 col-lg-3" key={product._id}><ProductCard product={product} /></div>)}</div></main>;
}