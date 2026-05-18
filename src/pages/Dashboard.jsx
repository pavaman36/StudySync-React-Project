import React, { useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { fetchDailyQuote } from '../services/quoteService';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  CartesianGrid 
} from 'recharts';
import { 
  IoFlameOutline, 
  IoCheckmarkDoneOutline, 
  IoTimeOutline, 
  IoCalendarOutline,
  IoArrowForwardOutline,
  IoInformationCircleOutline
} from 'react-icons/io5';
import ProgressBar from '../components/ProgressBar';
import Card from '../components/Card';
import WeatherWidget from '../components/WeatherWidget';
import Button from '../components/Button';
import './Dashboard.css';

export default function Dashboard() {
  const { user, tasks, habits, toggleTaskCompletion } = useContext(AppContext);
  const navigate = useNavigate();
  
  // States
  const [quote, setQuote] = useState({ text: 'Loading motivation...', author: 'StudySync AI' });
  const [quoteLoading, setQuoteLoading] = useState(true);
  const [calendarDate, setCalendarDate] = useState(new Date());

  // Fetch daily quotes
  useEffect(() => {
    let active = true;
    fetchDailyQuote().then(res => {
      if (active) {
        setQuote(res);
        setQuoteLoading(false);
      }
    });
    return () => { active = false; };
  }, []);

  // Task progress calculation
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.isCompleted).length;
  const taskProgress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  // Habit progress calculation for today
  const todayStr = new Date().toISOString().split('T')[0];
  const totalHabits = habits.length;
  const completedHabits = habits.filter(h => h.history.includes(todayStr)).length;
  const habitProgress = totalHabits > 0 ? Math.round((completedHabits / totalHabits) * 100) : 0;

  // Recharts custom analytics dataset
  const productivityData = [
    { name: 'Mon', hours: 4.5, tasks: 2 },
    { name: 'Tue', hours: 6.0, tasks: 4 },
    { name: 'Wed', hours: 3.5, tasks: 1 },
    { name: 'Thu', hours: 7.2, tasks: 5 },
    { name: 'Fri', hours: 5.0, tasks: 3 },
    { name: 'Sat', hours: 8.5, tasks: 6 },
    { name: 'Sun', hours: 6.8, tasks: 4 }
  ];

  // Quick Welcome greetings based on hour
  const getGreeting = () => {
    const hr = new Date().getHours();
    if (hr < 12) return 'Good Morning';
    if (hr < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  // Simple Mini-Calendar dates generator
  const getWeekDays = () => {
    const days = [];
    const tempDate = new Date(calendarDate);
    // Find monday of current week
    const day = tempDate.getDay();
    const diff = tempDate.getDate() - day + (day === 0 ? -6 : 1);
    tempDate.setDate(diff);

    for (let i = 0; i < 7; i++) {
      days.push(new Date(tempDate));
      tempDate.setDate(tempDate.getDate() + 1);
    }
    return days;
  };

  const weekDays = getWeekDays();

  // Next upcoming tasks (limit 3)
  const upcomingTasks = tasks
    .filter(t => !t.isCompleted)
    .slice(0, 3);

  return (
    <div className="dashboard-layout animate-fade-in">
      {/* Welcome Block */}
      <div className="welcome-banner glass-panel">
        <div className="welcome-left">
          <h1 className="welcome-title">{getGreeting()}, {user.username}! 👋</h1>
          <p className="welcome-subtitle">
            You have achieved a study score of **+240 XP** today. Your current focus efficiency is sitting at **88%**!
          </p>
        </div>
        <div className="welcome-avatar-wrapper">
          <img src={user.avatar} className="welcome-avatar" alt="Avatar" />
        </div>
      </div>

      {/* Analytics Summary Cards */}
      <div className="dashboard-stats-grid">
        <Card hoverable={true} className="stat-card">
          <div className="stat-header">
            <span className="stat-icon-wrapper purple-bg"><IoFlameOutline size={22} /></span>
            <span className="stat-label">Daily Streak</span>
          </div>
          <div className="stat-val-block">
            <span className="stat-value">{user.studyStreak} Days</span>
            <span className="stat-change positive">Active 🔥</span>
          </div>
          <p className="stat-desc">Complete daily goals to secure streaks!</p>
        </Card>

        <Card hoverable={true} className="stat-card">
          <div className="stat-header">
            <span className="stat-icon-wrapper cyan-bg"><IoCheckmarkDoneOutline size={22} /></span>
            <span className="stat-label">Study Progress</span>
          </div>
          <div className="stat-val-block">
            <span className="stat-value">{taskProgress}%</span>
            <span className="stat-subval">{completedTasks}/{totalTasks} Completed</span>
          </div>
          <ProgressBar value={completedTasks} max={totalTasks} color="secondary" />
        </Card>

        <Card hoverable={true} className="stat-card">
          <div className="stat-header">
            <span className="stat-icon-wrapper emerald-bg"><IoFlameOutline size={22} /></span>
            <span className="stat-label">Habits Today</span>
          </div>
          <div className="stat-val-block">
            <span className="stat-value">{habitProgress}%</span>
            <span className="stat-subval">{completedHabits}/{totalHabits} Ring Checked</span>
          </div>
          <ProgressBar value={completedHabits} max={totalHabits} color="success" />
        </Card>
      </div>

      {/* Main Grid: Recharts Visuals & Mini Tasks sidebar */}
      <div className="dashboard-main-grid">
        {/* Recharts Analytics Panel */}
        <Card hoverable={false} title="Productivity Analytics" className="chart-panel">
          <div className="chart-info-header">
            <div className="chart-info-item">
              <span className="dot purple-dot" />
              <span>Deep Study Hours</span>
            </div>
            <div className="chart-info-item">
              <span className="dot cyan-dot" />
              <span>Completed Tasks</span>
            </div>
          </div>

          <div className="chart-container" style={{ width: '100%', height: 260 }}>
            <ResponsiveContainer>
              <AreaChart data={productivityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="var(--primary)" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={11} />
                <YAxis stroke="var(--text-muted)" fontSize={11} />
                <Tooltip 
                  contentStyle={{ 
                    background: 'var(--bg-secondary)', 
                    borderColor: 'var(--card-border-hover)',
                    borderRadius: '8px',
                    color: 'var(--text-primary)' 
                  }} 
                />
                <Area type="monotone" dataKey="hours" stroke="var(--primary)" strokeWidth={2} fillOpacity={1} fill="url(#colorHours)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Action Widgets Sidebar */}
        <div className="dashboard-widgets-col">
          {/* Weather Widget */}
          <WeatherWidget />

          {/* Daily Motivational Quote */}
          <Card hoverable={true} title="Daily Inspiration" className="quote-card">
            {quoteLoading ? (
              <span className="quote-loader">Syncing quotes...</span>
            ) : (
              <figure className="quote-figure">
                <blockquote className="quote-text">“{quote.text}”</blockquote>
                <figcaption className="quote-author">— {quote.author}</figcaption>
              </figure>
            )}
          </Card>
        </div>
      </div>

      {/* Row 2: Upcoming tasks list & custom student calendar */}
      <div className="dashboard-secondary-grid">
        {/* Upcoming Tasks Checklist */}
        <Card 
          hoverable={false} 
          title="Upcoming Schedule Tasks" 
          actions={
            <Button variant="ghost" size="sm" onClick={() => navigate('/planner')}>
              Manage <IoArrowForwardOutline size={14} />
            </Button>
          }
        >
          {upcomingTasks.length === 0 ? (
            <div className="empty-tasks-box">
              <IoInformationCircleOutline size={28} />
              <p>Hooray! You have zero pending tasks today.</p>
            </div>
          ) : (
            <div className="dashboard-tasks-list">
              {upcomingTasks.map(task => (
                <div key={task.id} className="dash-task-item glass-panel">
                  <div className="dash-task-check-box">
                    <input 
                      type="checkbox" 
                      checked={task.isCompleted} 
                      onChange={() => toggleTaskCompletion(task.id)}
                    />
                  </div>
                  <div className="dash-task-details">
                    <span className="dash-task-title">{task.title}</span>
                    <div className="dash-task-metadata">
                      <span className="dash-task-subject">{task.subject}</span>
                      <span className="dash-task-due">🕒 {task.dueDate}</span>
                    </div>
                  </div>
                  <span className={`badge badge-${task.priority === 'high' ? 'danger' : task.priority === 'medium' ? 'warning' : 'primary'}`}>
                    {task.priority}
                  </span>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* Custom Mini Calendar */}
        <Card hoverable={false} title="Study Schedule Grid">
          <div className="calendar-widget">
            <div className="calendar-header">
              <span className="calendar-month-name">
                {calendarDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
              </span>
            </div>
            
            <div className="calendar-week-grid">
              {weekDays.map((day, idx) => {
                const isToday = day.toDateString() === new Date().toDateString();
                const dayNum = day.getDate();
                const dayName = day.toLocaleDateString('default', { weekday: 'short' });

                return (
                  <div key={idx} className={`calendar-day-box ${isToday ? 'active-today' : ''}`}>
                    <span className="cal-day-name">{dayName}</span>
                    <span className="cal-day-num">{dayNum}</span>
                  </div>
                );
              })}
            </div>

            <div className="calendar-tips-box">
              <p>💡 **Quick Note**: You have planned focus cycles set up for Tuesday and Saturday afternoon.</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
