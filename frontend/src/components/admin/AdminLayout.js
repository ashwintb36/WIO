import React from 'react';
import { NavLink, Link, Outlet, useNavigate } from 'react-router-dom';
import './Admin.css'; // This links to your new styles

const AdminLayout = () => {
  const navigate = useNavigate();
  const username = localStorage.getItem("userEmail") || "Admin";

  const handleLogout = () => {
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userId");
    navigate("/login");
  };

  return (
    <div className="admin-layout">
      {/* Sidebar Navigation */}
      <aside className="admin-sidebar">
        <div className="sidebar-logo">
          <Link to="/"><img src="/assets/assets/img/logo/wio logo.png" alt="WIO Logo" width="150" /></Link>
        </div>
        <nav className="sidebar-nav">
          <ul>
            {/* --- START: ICON CHANGE --- */}
            {/* Using a 'home' icon for the dashboard */}
            <li><NavLink to="/admin" end><i className="fa fa-home menu-icon"></i> <span className="menu-title">Dashboard</span></NavLink></li>
            {/* --- END: ICON CHANGE --- */}
            
            <li><NavLink to="/admin/viewusers"><i className="fa fa-users menu-icon"></i> <span className="menu-title">Users</span></NavLink></li>
            <li>
              <NavLink to="/admin/clothing"><i className="fa fa-clone menu-icon"></i> <span className="menu-title">Collections</span></NavLink>
            </li>
            <li>
              <NavLink to="/admin/editcloth"><i className="fa fa-edit menu-icon"></i> <span className="menu-title">Manage Clothing</span></NavLink>
            </li>
            <li>
              <NavLink to="/admin/booking"><i className="fa fa-bookmark menu-icon"></i> <span className="menu-title">Bookings</span></NavLink>
            </li>
          </ul>
        </nav>
      </aside>

      {/* Main Content Area */}
      <div className="admin-main">
        <header className="admin-header">
          <h1>Admin Panel</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span>Welcome, {username}</span>
            <button onClick={handleLogout} className="action-btn" title="Sign Out">
              <i className="fa fa-sign-out-alt" style={{marginRight: '8px'}}></i>
              Log Out
            </button>
          </div>
        </header>
        <main className="admin-content">
          <Outlet /> {/* Your admin pages will render here */}
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;

