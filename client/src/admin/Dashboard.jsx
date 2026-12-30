import { FiShoppingBag, FiUsers, FiDollarSign, FiBox } from 'react-icons/fi';

export default function Dashboard() {
  const stats = [
    ['Revenue', '₹84,250', FiDollarSign], ['Orders', '128', FiShoppingBag],
    ['Customers', '342', FiUsers], ['Products', '48', FiBox],
  ];
  return <div className="admin-page"><h1>Dashboard</h1><div className="admin-stats">{stats.map(([label, value, Icon]) => <div key={label}><Icon /><p>{label}</p><strong>{value}</strong></div>)}</div><div className="admin-chart"><h3>Sales overview</h3><div className="chart-bars">{[42,68,55,78,63,92,74].map((height, i) => <span key={i} style={{ height: `${height}%` }} />)}</div></div></div>;
}