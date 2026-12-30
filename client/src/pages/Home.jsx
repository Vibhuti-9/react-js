import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products } from '../data';

export default function Home() {
  return (
    <>
      <section className="hero-section">
        <div className="hero-content">
          <p className="eyebrow">Spring / Summer 2026</p>
          <h1>Effortless pieces.<br />Everyday elegance.</h1>
          <p>Designed for comfort. Made to last.</p>
          <Link className="btn-primary-custom" to="/products">Shop the collection</Link>
        </div>
      </section>
      <section className="container section-block">
        <div className="section-heading"><div><p className="eyebrow">Curated for you</p><h2>Best sellers</h2></div><Link to="/products">View all →</Link></div>
        <div className="row g-4">{products.filter((product) => product.badge === 'Bestseller').slice(0, 8).map((product) => <div className="col-sm-6 col-lg-3" key={product._id}><ProductCard product={product} /></div>)}</div>
      </section>
      <section className="container section-block">
        <div className="category-grid">
          <Link to="/products?category=Women" className="category-card women"><span>Women</span></Link>
          <Link to="/products?category=Men" className="category-card men"><span>Men</span></Link>
        </div>
      </section>
    </>
  );
}