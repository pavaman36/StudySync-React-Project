import React, { useState, useContext, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { useToast } from '../hooks/useToast';
import { IoEyeOutline, IoEyeOffOutline, IoMailOutline, IoLockClosedOutline, IoPersonOutline } from 'react-icons/io5';
import Button from '../components/Button';
import Card from '../components/Card';
import './Auth.css';

export default function Signup() {
  const { signupUser, isAuthenticated } = useContext(AppContext);
  const toast = useToast();
  const navigate = useNavigate();

  // Form inputs states
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const validate = () => {
    const errs = {};
    if (!username.trim()) {
      errs.username = 'Username is required';
    } else if (username.length < 3) {
      errs.username = 'Username must be at least 3 characters';
    }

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

    if (password !== confirmPassword) {
      errs.confirmPassword = 'Passwords do not match';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setTimeout(() => {
      const res = signupUser(username, email, password);
      setLoading(false);

      if (res.success) {
        localStorage.setItem('studysync_auth', 'true');
        toast.success(`Account created! Welcome to StudySync AI, ${username}! 🎉`);
        navigate('/dashboard');
      } else {
        toast.error(res.message || 'Registration failed.');
      }
    }, 1000);
  };

  return (
    <div className="auth-layout animate-fade-in">
      <div className="auth-container">
        <h2 className="auth-logo" onClick={() => navigate('/')}>
          StudySync <span className="accent">AI</span>
        </h2>
        
        <Card hoverable={false} className="auth-card">
          <div className="auth-card-header">
            <h3>Create Account</h3>
            <p>Scaffold your personal study and habit tracker suite today.</p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label className="form-label" htmlFor="username-input">Full Name / Username</label>
              <div className="input-with-icon">
                <IoPersonOutline className="input-icon" />
                <input 
                  id="username-input"
                  className={`form-control ${errors.username ? 'is-invalid' : ''}`}
                  type="text" 
                  placeholder="e.g. Alex Miller"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>
              {errors.username && <span className="error-text">{errors.username}</span>}
            </div>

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
                  placeholder="Minimum 6 characters"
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

            <div className="form-group">
              <label className="form-label" htmlFor="confirm-password-input">Confirm Password</label>
              <div className="input-with-icon">
                <IoLockClosedOutline className="input-icon" />
                <input 
                  id="confirm-password-input"
                  className={`form-control ${errors.confirmPassword ? 'is-invalid' : ''}`}
                  type={showPassword ? 'text' : 'password'} 
                  placeholder="Repeat your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>
              {errors.confirmPassword && <span className="error-text">{errors.confirmPassword}</span>}
            </div>

            <Button type="submit" loading={loading} variant="primary" className="auth-btn">
              Generate Free Workspace
            </Button>
          </form>

          <p className="auth-footer-text">
            Already have an account? <Link to="/login" className="auth-link">Login</Link>
          </p>
        </Card>
      </div>
    </div>
  );
}
