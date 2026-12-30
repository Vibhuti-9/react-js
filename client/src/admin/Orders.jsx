export default function Orders() {
  const orders = [['TH-10042','Aarav Shah','₹2,499','Delivered'],['TH-10043','Mira Kapoor','₹6,798','Processing'],['TH-10044','Rohan Das','₹3,299','Shipped']];
  return <div className="admin-page"><h1>Orders</h1><div className="admin-table"><table><thead><tr><th>Order</th><th>Customer</th><th>Total</th><th>Status</th></tr></thead><tbody>{orders.map((row) => <tr key={row[0]}>{row.map((cell, i) => <td key={i}>{i === 3 ? <span className="status-pill">{cell}</span> : cell}</td>)}</tr>)}</tbody></table></div></div>;
}