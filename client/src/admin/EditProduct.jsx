import { useParams, useNavigate } from 'react-router-dom';
import { products } from '../data';
export default function EditProduct() {
  const { id } = useParams(); const navigate = useNavigate();
  const product = products.find((p) => p._id === id) || products[0];
  return <div className="admin-page"><h1>Edit product</h1><form className="admin-form" onSubmit={(e) => { e.preventDefault(); navigate('/admin/products'); }}><label>Name</label><input defaultValue={product.name} /><label>Price</label><input defaultValue={product.price} type="number" /><label>Description</label><textarea defaultValue="Premium everyday essential." rows="5" /><button className="btn-primary-custom mt-4">Save changes</button></form></div>;
}