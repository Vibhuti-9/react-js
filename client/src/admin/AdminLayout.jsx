import { NavLink, Outlet } from 'react-router-dom';
import { FiGrid, FiShoppingBag, FiBox, FiUsers, FiTag, FiCreditCard, FiStar, FiBarChart2 } from 'react-icons/fi';

export default function AdminLayout() {
  const links = [
    ['/admin', 'Dashboard', FiGrid], ['/admin/products', 'Products', FiBox],
    ['/admin/categories', 'Categories', FiTag], ['/admin/orders', 'Orders', FiShoppingBag],
    ['/admin/customers', 'Customers', FiUsers], ['/admin/coupons', 'Coupons', FiTag],
    ['/admin/payments', 'Payments', FiCreditCard], ['/admin/reviews', 'Reviews', FiStar],
    ['/admin/reports', 'Reports', FiBarChart2],
  ];
  return <div className="admin-shell"><aside><h2 className="brand-mark">THREADLY</h2>{links.map(([to, label, Icon]) => <NavLink end={to === '/admin'} key={to} to={to}><Icon />{label}</NavLink>)}</aside><main><Outlet /></main></div>;
}