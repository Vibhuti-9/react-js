import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container py-5">
        <div className="row g-4">
          <div className="col-lg-4">
            <h4 className="brand-mark">THREADLY</h4>
            <p>Thoughtfully made clothing for every day. Premium fabrics, lasting comfort, timeless style.</p>
          </div>
          <div className="col-6 col-lg-2"><h6>Shop</h6><Link to="/products">All products</Link><Link to="/products?category=Women">Women</Link><Link to="/products?category=Men">Men</Link></div>
          <div className="col-6 col-lg-2"><h6>Help</h6><Link to="/contact">Contact</Link><Link to="/orders">Track order</Link><Link to="/cart">Returns</Link></div>
          <div className="col-lg-4"><h6>Join our newsletter</h6><div className="newsletter"><input placeholder="Email address" /><button>Subscribe</button></div></div>
        </div>
        <div className="footer-bottom">© 2026 Threadly. All rights reserved.</div>
      </div>
    </footer>
  );
}