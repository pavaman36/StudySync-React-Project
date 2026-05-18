import React, { useContext, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { 
  IoSunnyOutline, 
  IoMoonOutline, 
  IoNotificationsOutline, 
  IoFlameOutline,
  IoCheckmarkDoneOutline
} from 'react-icons/io5';
import './Navbar.css';

export default function Navbar() {
  const { user, tasks, theme, toggleTheme } = useContext(AppContext);
  const location = useLocation();
  const [showNotifications, setShowNotifications] = useState(false);

  // Dynamic Page Titles based on active path
  const getPageTitle = () => {
    switch (location.pathname) {
      case '/dashboard': return 'Dashboard';
      case '/planner': return 'Study Planner';
      case '/habits': return 'Habit Tracker';
      case '/pomodoro': return 'Pomodoro Timer';
      case '/notes': return 'My Notes';
      case '/ai-chat': return 'AI Assistant';
      case '/profile': return 'My Profile';
      case '/settings': return 'Settings';
      default: return 'StudySync AI';
    }
  };

  const completedToday = tasks.filter(t => t.isCompleted).length;

  const mockNotifications = [
    { id: 1, text: '📅 Midterm Chemistry due in 24 hours!', time: '10m ago' },
    { id: 2, text: '🔥 3-day deep study streak achieved!', time: '1h ago' },
    { id: 3, text: '💡 StudySync AI synthesized a new custom study guide!', time: '5h ago' }
  ];

  return (
    <header className="navbar-container">
      <div className="navbar-left">
        <h2 className="navbar-page-title">{getPageTitle()}</h2>
      </div>

      <div className="navbar-right">
        {/* Streak Counter */}
        <div className="navbar-stat-badge" title="Active Study Streak">
          <IoFlameOutline size={18} className="streak-icon" />
          <span className="navbar-stat-val">{user.studyStreak} Days</span>
        </div>

        {/* Completed Tasks count */}
        <div className="navbar-stat-badge" title="Completed Tasks Today">
          <IoCheckmarkDoneOutline size={18} className="done-icon" />
          <span className="navbar-stat-val">{completedToday} Done</span>
        </div>

        {/* Dark/Light mode trigger */}
        <button 
          className="navbar-icon-btn" 
          onClick={toggleTheme}
          title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {theme === 'dark' ? <IoSunnyOutline size={20} /> : <IoMoonOutline size={20} />}
        </button>

        {/* Notifications Icon with dynamic Dropdown */}
        <div className="navbar-notify-box">
          <button 
            className="navbar-icon-btn" 
            onClick={() => setShowNotifications(!showNotifications)}
            title="Notifications"
          >
            <IoNotificationsOutline size={20} />
            <span className="notify-badge">{mockNotifications.length}</span>
          </button>

          {showNotifications && (
            <div className="notify-dropdown glass-panel animate-slide-up">
              <div className="notify-dropdown-header">
                <h4>Notifications</h4>
                <button className="notify-clear" onClick={() => setShowNotifications(false)}>Close</button>
              </div>
              <div className="notify-dropdown-body">
                {mockNotifications.map((notif) => (
                  <div key={notif.id} className="notify-item">
                    <p className="notify-text">{notif.text}</p>
                    <span className="notify-time">{notif.time}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User avatar snapshot */}
        <div className="navbar-profile-box">
          <img className="navbar-avatar" src={user.avatar} alt={user.username} />
          <span className="navbar-username">{user.username}</span>
        </div>
      </div>
    </header>
  );
}
