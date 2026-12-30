import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { FiHeart } from 'react-icons/fi';
import { products } from '../data';
import { useCart } from '../context/useCart';
import { useWishlist } from '../context/useWishlist';

export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find((item) => item._id === id) || products[0];
  const [size, setSize] = useState(product.sizes?.[0] || 'M');
  const [color, setColor] = useState(product.colors?.[0] || 'Classic');
  const { addItem } = useCart();
  const { toggle } = useWishlist();
  return (
    <main className="container section-block">
      <div className="row g-5 product-detail">
        <div className="col-lg-7"><img src={product.image} alt={product.name} /></div>
        <div className="col-lg-5">
          <p className="eyebrow">{product.categoryName}</p><h1>{product.name}</h1>
          <div className="detail-price">₹{product.price} <s>{product.compareAtPrice ? `₹${product.compareAtPrice}` : ''}</s></div>
          <p className="detail-description">Made from premium materials with a relaxed, considered fit. Designed to become a staple in your everyday wardrobe.</p>
          <label>Size</label><div className="size-list">{product.sizes.map((item) => <button className={size === item ? 'active' : ''} onClick={() => setSize(item)} key={item}>{item}</button>)}</div>
          <label>Color</label><div className="size-list">{product.colors.map((item) => <button className={color === item ? 'active' : ''} onClick={() => setColor(item)} key={item}>{item}</button>)}</div>
          <div className="detail-actions"><button className="btn-primary-custom" onClick={() => addItem(product, 1, size, color)}>Add to bag</button><button className="wishlist-detail" onClick={() => toggle(product)}><FiHeart /></button></div>
        </div>
      </div>
    </main>
  );
}