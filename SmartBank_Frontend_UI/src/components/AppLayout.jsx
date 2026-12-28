import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Landmark, LayoutDashboard, ArrowLeftRight, UserRound, Settings, LogOut, Menu, X } from "lucide-react";
import React, { useState } from "react";

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/transactions", label: "Transactions", icon: ArrowLeftRight },
  { to: "/profile", label: "Profile", icon: UserRound },
  { to: "/settings", label: "Settings", icon: Settings }
];

export default function AppLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/", { replace: true });
  };

  return (
    <div className="app-shell">
      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <div className="brand brand-light"><span className="brand-icon"><Landmark size={25} /></span><span>SmartBank</span></div>
        <div className="sidebar-label">MENU</div>
        <nav className="side-nav">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} onClick={() => setMenuOpen(false)} className={({ isActive }) => isActive ? "side-link active" : "side-link"}>
              <Icon size={19} /><span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <button className="side-link logout-link" onClick={handleLogout}><LogOut size={19} /><span>Logout</span></button>
        <div className="sidebar-bottom"><div className="secure-dot" /> Secure banking experience</div>
      </aside>

      {menuOpen && <button className="mobile-scrim" aria-label="Close menu" onClick={() => setMenuOpen(false)} />}
      <main className="main-area">
        <header className="topbar">
          <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button>
          <div className="topbar-spacer" />
          <div className="top-user">
            <div className="avatar">{user?.name?.charAt(0)?.toUpperCase() || "Y"}</div>
            <div><strong>{user?.name || "Customer"}</strong><small>Personal Banking</small></div>
          </div>
        </header>
        <div className="page-content"><Outlet /></div>
        <footer className="footer">© 2026 SmartBank. This is a frontend demo application.</footer>
      </main>
    </div>
  );
}
