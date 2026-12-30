export default function Loader({ label = 'Loading...' }) {
  return <div className="loader-wrap"><div className="spinner-border" role="status" /><span>{label}</span></div>;
}