import { useAuth } from '../context/useAuth';

export default function Profile() {
  const { user } = useAuth();
  return <main className="container section-block"><div className="page-heading"><p className="eyebrow">Account</p><h1>Profile</h1></div><div className="profile-card"><label>Full name</label><input defaultValue={user?.name || ''} /><label>Email address</label><input defaultValue={user?.email || ''} /><label>Phone number</label><input placeholder="+91" /><button className="btn-primary-custom" onClick={(e) => e.preventDefault()}>Save changes</button></div></main>;
}