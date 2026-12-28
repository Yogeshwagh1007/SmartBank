import { useAuth } from "../context/AuthContext";
import { Mail, Phone, UserRound, ShieldCheck } from "lucide-react";
import React from "react";

export default function Profile() {
  const { user } = useAuth();
  return <div className="page">
    <div className="page-heading-row"><div><div className="eyebrow">ACCOUNT</div><h1>My Profile</h1><p>View your personal account information.</p></div></div>
    <section className="content-card profile-card">
      <div className="profile-cover" />
      <div className="profile-main"><div className="profile-avatar">{user?.name?.charAt(0)?.toUpperCase() || "U"}</div><div><h2>{user?.name || "SmartBank User"}</h2><p>SmartBank customer</p></div><span className="verified-pill"><ShieldCheck size={15} /> Demo profile</span></div>
      <div className="profile-details">
        <Info icon={<UserRound />} label="Full Name" value={user?.name || "Not available"} />
        <Info icon={<Mail />} label="Email Address" value={user?.email || "Not available"} />
        <Info icon={<Phone />} label="Mobile Number" value={user?.mobile || "Not available"} />
      </div>
      <p className="demo-disclaimer">Profile editing will be enabled after backend integration.</p>
    </section>
  </div>;
}
function Info({ icon, label, value }) { return <div className="profile-info"><span>{icon}</span><div><small>{label}</small><strong>{value}</strong></div></div>; }
