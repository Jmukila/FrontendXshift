import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  FaHome, 
  FaHashtag, 
  FaBell, 
  FaEnvelope, 
  FaUser, 
  FaSignOutAlt,
  FaTwitter 
} from 'react-icons/fa';
import './Sidebar.css';

const Sidebar = ({ currentUser, onLogout }) => {
  const location = useLocation();

  const navItems = [
    { path: '/', icon: FaHome, label: 'Home' },
    { path: '/explore', icon: FaHashtag, label: 'Explore' },
    { path: '/notifications', icon: FaBell, label: 'Notifications' },
    { path: '/messages', icon: FaEnvelope, label: 'Messages' },
    { path: `/profile/${currentUser?.username || 'user'}`, icon: FaUser, label: 'Profile' },
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <FaTwitter className="twitter-logo" />
      </div>
      
      <nav className="sidebar-nav">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-item ${isActive ? 'active' : ''}`}
            >
              <Icon className="nav-icon" />
              <span className="nav-label">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        {currentUser && (
          <div className="user-profile">
            <img
              src={currentUser.profileImage || 'https://via.placeholder.com/40'}
              alt="Profile"
              className="profile-image"
            />
            <div className="user-info">
              <div className="user-name">{currentUser.name}</div>
              <div className="user-username">@{currentUser.username}</div>
            </div>
          </div>
        )}
        
        <button className="logout-btn" onClick={onLogout}>
          <FaSignOutAlt />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
