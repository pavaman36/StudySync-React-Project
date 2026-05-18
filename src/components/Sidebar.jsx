import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  IoGridOutline, 
  IoCalendarOutline, 
  IoFlameOutline, 
  IoTimerOutline, 
  IoBookOutline, 
  IoChatboxEllipsesOutline, 
  IoPersonOutline, 
  IoSettingsOutline,
  IoLogOutOutline,
  IoChevronBackOutline,
  IoChevronForwardOutline
} from 'react-icons/io5';
import './Sidebar.css';

/**
 * Sidebar Navigation Drawer
 * @param {boolean} collapsed - Collapses sidebar into narrow icon format
 * @param {function} setCollapsed - Set collapse state
 * @param {function} onLogout - Triggers state logs out
 */
export default function Sidebar({ collapsed, setCollapsed, onLogout }) {
  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: <IoGridOutline size={20} /> },
    { path: '/planner', label: 'Study Planner', icon: <IoCalendarOutline size={20} /> },
    { path: '/habits', label: 'Habit Tracker', icon: <IoFlameOutline size={20} /> },
    { path: '/pomodoro', label: 'Pomodoro Timer', icon: <IoTimerOutline size={20} /> },
    { path: '/notes', label: 'Notes Section', icon: <IoBookOutline size={20} /> },
    { path: '/ai-chat', label: 'AI Assistant', icon: <IoChatboxEllipsesOutline size={20} /> },
    { path: '/profile', label: 'Profile Console', icon: <IoPersonOutline size={20} /> },
    { path: '/settings', label: 'App Settings', icon: <IoSettingsOutline size={20} /> }
  ];

  return (
    <aside className={`sidebar-container ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-brand-box">
        {!collapsed && <span className="sidebar-brand">StudySync <span className="accent">AI</span></span>}
        {collapsed && <span className="sidebar-brand-sm">S<span className="accent">S</span></span>}
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink 
            key={item.path}
            to={item.path}
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            title={collapsed ? item.label : ''}
          >
            <span className="sidebar-icon">{item.icon}</span>
            {!collapsed && <span className="sidebar-label">{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button 
          className="sidebar-link sidebar-logout-btn" 
          onClick={onLogout}
          title={collapsed ? 'Logout Session' : ''}
        >
          <span className="sidebar-icon"><IoLogOutOutline size={20} /></span>
          {!collapsed && <span className="sidebar-label">Logout</span>}
        </button>

        <button 
          className="sidebar-collapse-trigger"
          onClick={() => setCollapsed(!collapsed)}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <IoChevronForwardOutline size={16} /> : <IoChevronBackOutline size={16} />}
        </button>
      </div>
    </aside>
  );
}
