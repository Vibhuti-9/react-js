import { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { FiHeart, FiShoppingBag, FiUser, FiMenu, FiSearch } from 'react-icons/fi';
import { useCart } from '../context/useCart';
import { useWishlist } from '../context/useWishlist';
import { useAuth } from '../context/useAuth';

export default function Navbar() {
  const { count } = useCart();
  const { items: wishlist } = useWishlist();
  const { user, logout } = useAuth();
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const submitSearch = (event) => {
    event.preventDefault();
    const query = search.trim();
    navigate(query ? `/products?search=${encodeURIComponent(query)}` : '/products');
  };

  return (
    <nav className="navbar navbar-expand-lg bg-white border-bottom sticky-top">
      <div className="container">
        <Link className="navbar-brand brand-mark" to="/">THREADLY</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-label="Menu">
          <FiMenu />
        </button>
        <div className="collapse navbar-collapse" id="mainNav">
          <ul className="navbar-nav mx-auto">
            <li className="nav-item"><NavLink className="nav-link" to="/">Home</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/products">Shop</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/products?category=Women">Women</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/products?category=Men">Men</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/products?category=Accessories">Accessories</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/products?category=Kids">Kids</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/products?category=Footwear">Footwear</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/contact">Contact</NavLink></li>
          </ul>
          <form className="navbar-search" onSubmit={submitSearch} role="search">
            <FiSearch aria-hidden="true" />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search products"
              aria-label="Search products"
            />
          </form>
          <div className="d-flex align-items-center gap-3 nav-actions">
            <Link to="/wishlist" className="icon-link" aria-label="Wishlist"><FiHeart /><span className="count">{wishlist.length}</span></Link>
            <Link to="/cart" className="icon-link" aria-label="Cart"><FiShoppingBag /><span className="count">{count}</span></Link>
            {user ? (
              <div className="dropdown">
                <button className="icon-link dropdown-toggle" data-bs-toggle="dropdown"><FiUser /></button>
                <ul className="dropdown-menu dropdown-menu-end">
                  <li><Link className="dropdown-item" to="/profile">Profile</Link></li>
                  <li><Link className="dropdown-item" to="/orders">My orders</Link></li>
                  {user.role === 'admin' && <li><Link className="dropdown-item" to="/admin">Admin</Link></li>}
                  <li><button className="dropdown-item" onClick={logout}>Logout</button></li>
                </ul>
              </div>
            ) : <Link to="/login" className="icon-link" aria-label="Login"><FiUser /></Link>}
          </div>
        </div>
      </div>
    </nav>
  );
}