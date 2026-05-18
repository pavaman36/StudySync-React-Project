import React, { useState, useContext, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { useToast } from '../hooks/useToast';
import { IoEyeOutline, IoEyeOffOutline, IoMailOutline, IoLockClosedOutline } from 'react-icons/io5';
import Button from '../components/Button';
import Card from '../components/Card';
import './Auth.css';

export default function Login() {
  const { loginUser, isAuthenticated } = useContext(AppContext);
  const toast = useToast();
  const navigate = useNavigate();

  // Controlled component states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  // Read remembered user
  useEffect(() => {
    const rememberedEmail = localStorage.getItem('studysync_remembered_email');
    if (rememberedEmail) {
      setEmail(rememberedEmail);
    }
  }, []);

  const validate = () => {
    const errs = {};
    if (!email) {
      errs.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      errs.email = 'Email address is invalid';
    }

    if (!password) {
      errs.password = 'Password is required';
    } else if (password.length < 6) {
      errs.password = 'Password must be at least 6 characters';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setTimeout(() => {
      const res = loginUser(email, password);
      setLoading(false);

      if (res.success) {
        if (rememberMe) {
          localStorage.setItem('studysync_remembered_email', email);
        } else {
          localStorage.removeItem('studysync_remembered_email');
        }
        localStorage.setItem('studysync_auth', 'true');
        toast.success('Successfully logged in! Welcome back.');
        navigate('/dashboard');
      } else {
        toast.error(res.message || 'Login failed. Please check credentials.');
      }
    }, 1000);
  };

  const handleGuestLogin = () => {
    setLoading(true);
    setTimeout(() => {
      loginUser('guest@studysync.ai', 'guestpass123');
      localStorage.setItem('studysync_auth', 'true');
      setLoading(false);
      toast.success('Logged in as Guest Explorer! 🚀');
      navigate('/dashboard');
    }, 800);
  };

  return (
    <div className="auth-layout animate-fade-in">
      <div className="auth-container">
        <h2 className="auth-logo" onClick={() => navigate('/')}>
          StudySync <span className="accent">AI</span>
        </h2>
        
        <Card hoverable={false} className="auth-card">
          <div className="auth-card-header">
            <h3>Welcome Back</h3>
            <p>Enter your credentials to access your productivity console.</p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label className="form-label" htmlFor="email-input">Email Address</label>
              <div className="input-with-icon">
                <IoMailOutline className="input-icon" />
                <input 
                  id="email-input"
                  className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                  type="text" 
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              {errors.email && <span className="error-text">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="password-input">Password</label>
              <div className="input-with-icon">
                <IoLockClosedOutline className="input-icon" />
                <input 
                  id="password-input"
                  className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                  type={showPassword ? 'text' : 'password'} 
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button 
                  type="button"
                  className="pw-toggle-btn"
                  onClick={() => setShowPassword(!showPassword)}
                  tabIndex="-1"
                >
                  {showPassword ? <IoEyeOffOutline size={18} /> : <IoEyeOutline size={18} />}
                </button>
              </div>
              {errors.password && <span className="error-text">{errors.password}</span>}
            </div>

            <div className="auth-options">
              <label className="checkbox-label">
                <input 
                  type="checkbox" 
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span>Remember Me</span>
              </label>
              <span className="forgot-password">Forgot Password?</span>
            </div>

            <Button type="submit" loading={loading} variant="primary" className="auth-btn">
              Login to Workspace
            </Button>
          </form>

          <div className="auth-divider">
            <span>OR CONTINUE WITH</span>
          </div>

          <Button 
            onClick={handleGuestLogin} 
            variant="outline" 
            className="guest-login-btn"
            disabled={loading}
          >
            Explore as Guest (Instant Access)
          </Button>

          <p className="auth-footer-text">
            Don't have an account? <Link to="/signup" className="auth-link">Sign Up</Link>
          </p>
        </Card>
      </div>
    </div>
  );
}
