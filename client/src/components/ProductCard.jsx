import { Link } from 'react-router-dom';
import { FiHeart, FiShoppingBag } from 'react-icons/fi';
import { useCart } from '../context/useCart';
import { useWishlist } from '../context/useWishlist';

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const { toggle, isWishlisted } = useWishlist();
  const image = product.images?.[0]?.url || product.image;
  return (
    <article className="product-card">
      <div className="product-image">
        <Link to={`/products/${product._id}`}><img src={image} alt={product.name} /></Link>
        {product.badge && <span className="badge-product">{product.badge}</span>}
        <button className={`wishlist-btn ${isWishlisted(product._id) ? 'active' : ''}`} onClick={() => toggle(product)} aria-label="Toggle wishlist"><FiHeart /></button>
        <button className="quick-add" onClick={() => addItem(product)}> <FiShoppingBag /> Quick add</button>
      </div>
      <div className="product-info">
        <p className="product-category">{product.category?.name || product.categoryName || 'Collection'}</p>
        <Link to={`/products/${product._id}`}><h3>{product.name}</h3></Link>
        <div className="product-price">₹{product.price}<s>{product.compareAtPrice ? `₹${product.compareAtPrice}` : ''}</s></div>
      </div>
    </article>
  );
}