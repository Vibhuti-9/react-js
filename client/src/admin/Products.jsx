import { Link } from 'react-router-dom';
import { products } from '../data';
export default function Products() {
  return <div className="admin-page"><div className="admin-heading"><h1>Products</h1><Link className="btn-primary-custom" to="/admin/products/new">Add product</Link></div><div className="admin-table"><table><thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th></th></tr></thead><tbody>{products.map((p) => <tr key={p._id}><td><img src={p.image} alt="" />{p.name}</td><td>{p.categoryName}</td><td>₹{p.price}</td><td>24</td><td><Link to={`/admin/products/${p._id}/edit`}>Edit</Link></td></tr>)}</tbody></table></div></div>;
}