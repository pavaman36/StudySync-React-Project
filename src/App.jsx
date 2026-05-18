import React, { useContext, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, AppContext } from './context/AppContext';

// Import Reusable Layout Shells
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ToastContainer from './components/Toast';

// Import All Page Screens
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import StudyPlanner from './pages/StudyPlanner';
import HabitTracker from './pages/HabitTracker';
import PomodoroTimer from './pages/PomodoroTimer';
import Notes from './pages/Notes';
import AIAssistant from './pages/AIAssistant';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import NotFound from './pages/NotFound';

/**
 * Protected Route Wrapper
 * Safeguards private dashboard areas. Redirects to Login screen if not verified.
 */
function ProtectedRoute({ children }) {
  const { isAuthenticated } = useContext(AppContext);
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

/**
 * Global App Shell Layout
 * Unifies sidebar collapses and main content flows.
 */
function AppLayout() {
  const { logoutUser } = useContext(AppContext);
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="app-layout">
      {/*Collapsible sidebar navigation */}
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} onLogout={logoutUser} />

      {/* Main viewport panels */}
      <main className={`main-content ${collapsed ? 'collapsed' : ''}`}>
        <Navbar />
        
        <div className="page-container">
          <Routes>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/planner" element={<StudyPlanner />} />
            <Route path="/habits" element={<HabitTracker />} />
            <Route path="/pomodoro" element={<PomodoroTimer />} />
            <Route path="/notes" element={<Notes />} />
            <Route path="/ai-chat" element={<AIAssistant />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/settings" element={<Settings />} />
            
            {/* Catch-all subpage 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>

        <Footer />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        {/* Floating Toast Notification Layer */}
        <ToastContainer />

        <Routes>
          {/* Public landing pages */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Protected Dashboard Area (Nested under ProtectedRoute) */}
          <Route 
            path="/*" 
            element={
              <ProtectedRoute>
                <AppLayout />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
