import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  IoCalendarOutline, 
  IoFlameOutline, 
  IoTimerOutline, 
  IoBookOutline, 
  IoChatboxEllipsesOutline,
  IoShieldCheckmarkOutline
} from 'react-icons/io5';
import Button from '../components/Button';
import Card from '../components/Card';
import './Home.css';

export default function Home() {
  const navigate = useNavigate();

  const handleLaunch = () => {
    // Check authentication or redirect to login
    const auth = localStorage.getItem('studysync_auth') === 'true';
    if (auth) {
      navigate('/dashboard');
    } else {
      navigate('/login');
    }
  };

  const features = [
    {
      icon: <IoCalendarOutline size={36} />,
      title: 'Study Planner',
      desc: 'Create highly structured, color-coded study schedules. Filter by due date or priority level.'
    },
    {
      icon: <IoFlameOutline size={36} />,
      title: 'Habit Tracker',
      desc: 'Build consistency with streaks, weekly visualization grids, and persistent completion logs.'
    },
    {
      icon: <IoTimerOutline size={36} />,
      title: 'Pomodoro Timer',
      desc: 'Maintain extreme focus using scientific work-break cycles, dynamic sounds, and page header status updates.'
    },
    {
      icon: <IoBookOutline size={36} />,
      title: 'Rich Notes',
      desc: 'Draft clean notes with dynamic markdown styles, category folders, and live textareas.'
    },
    {
      icon: <IoChatboxEllipsesOutline size={36} />,
      title: 'AI Assistant',
      desc: 'Get coaching feedback, scheduling checklists, and personalized study tips from your custom AI Coach.'
    },
    {
      icon: <IoShieldCheckmarkOutline size={36} />,
      title: 'Local Sync',
      desc: 'Your data is completely private. Everything is synced securely in your browser localStorage.'
    }
  ];

  return (
    <div className="home-layout animate-fade-in">
      <header className="home-navbar">
        <h2 className="home-brand">StudySync <span className="accent">AI</span></h2>
        <div className="home-nav-actions">
          <Button variant="outline" size="sm" onClick={() => navigate('/login')}>Login</Button>
          <Button variant="primary" size="sm" onClick={() => navigate('/signup')}>Sign Up</Button>
        </div>
      </header>

      <main className="home-main">
        {/* Hero Section */}
        <section className="home-hero">
          <div className="hero-glow animate-float" />
          <h1 className="hero-title animate-slide-up">
            Master Your Studies with <br />
            <span className="gradient-text">AI Productivity Systems</span>
          </h1>
          <p className="hero-subtitle animate-slide-up">
            StudySync AI seamlessly unifies scheduling, habit streaks, Pomodoro focus blocks, notes, and AI coaching into a single, premium glassmorphism console.
          </p>
          <div className="hero-actions animate-slide-up">
            <Button variant="primary" size="lg" onClick={handleLaunch}>Launch Application</Button>
            <Button variant="outline" size="lg" onClick={() => navigate('/signup')}>Create Free Account</Button>
          </div>
        </section>

        {/* Feature Grid */}
        <section className="home-features">
          <h2 className="section-title">Built to Empower Modern Students</h2>
          <p className="section-subtitle">Everything you need to master your cognitive routines and accelerate learning.</p>
          
          <div className="features-grid">
            {features.map((feat, idx) => (
              <Card key={idx} hoverable={true} className="feature-card">
                <div className="feature-icon">{feat.icon}</div>
                <h3 className="feature-title">{feat.title}</h3>
                <p className="feature-desc">{feat.desc}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* Dynamic CTA */}
        <section className="home-cta">
          <div className="cta-panel glass-panel">
            <h2>Ready to Elevate Your Cognitive Routines?</h2>
            <p>Get started today and achieve your study goals with StudySync AI.</p>
            <Button variant="primary" size="lg" onClick={handleLaunch}>Launch StudySync AI</Button>
          </div>
        </section>
      </main>

      <footer className="home-footer">
        <p>© {new Date().getFullYear()} StudySync AI. All rights reserved.</p>
      </footer>
    </div>
  );
}
