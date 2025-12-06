import React from 'react';
import { NavLink, Link, Outlet, useNavigate } from 'react-router-dom';
import './User.css'; // Use the user-specific CSS

const UserLayout = () => {
  const navigate = useNavigate();
  const username = localStorage.getItem("userEmail") || "User";
  const whatsappNumber = "919746012407"; // Your WhatsApp number without '+' or spaces

  const handleLogout = () => {
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userId");
    navigate("/login");
  };

  return (
    <div className="user-layout">
      {/* Sidebar Navigation */}
      <aside className="user-sidebar">
        <div className="sidebar-logo">
          <Link to="/"><img src="/assets/assets/img/logo/wio logo.png" alt="WIO Logo" width="150" /></Link>
        </div>
        <nav className="sidebar-nav">
          <ul>
            <li><NavLink to="/user" end><i className="fa fa-home menu-icon"></i> <span className="menu-title">Dashboard</span></NavLink></li>
            <li><NavLink to="/user/inventory"><i className="fa fa-tshirt menu-icon"></i> <span className="menu-title">Browse Collection</span></NavLink></li>
            <li><NavLink to="/user/mybookings"><i className="fa fa-bookmark menu-icon"></i> <span className="menu-title">My Bookings</span></NavLink></li>
          </ul>
        </nav>
      </aside>

      {/* Main Content Area */}
      <div className="user-main">
        <header className="user-header">
          <h1>Welcome, {username}</h1>
          <button onClick={handleLogout} className="primary-button">
            Log Out
          </button>
        </header>
        <main className="user-content">
          <Outlet />
        </main>
      </div>

      {/* --- START: ADDED WHATSAPP FLOATING BUTTON --- */}
      <a 
        href={`https://wa.me/${whatsappNumber}`} 
        className="whatsapp-fab" 
        target="_blank" 
        rel="noopener noreferrer"
        title="Chat with us on WhatsApp"
      >
        <i className="fab fa-whatsapp"></i> {/* Font Awesome WhatsApp icon */}
      </a>
      {/* --- END: ADDED WHATSAPP FLOATING BUTTON --- */}

    </div>
  );
}

export default UserLayout;
