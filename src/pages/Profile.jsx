import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { useToast } from '../hooks/useToast';
import { 
  IoPersonOutline, 
  IoMailOutline, 
  IoFlameOutline, 
  IoCheckmarkDoneOutline,
  IoCalendarClearOutline,
  IoRibbonOutline
} from 'react-icons/io5';
import Button from '../components/Button';
import Card from '../components/Card';
import './Profile.css';

export default function Profile() {
  const { user, tasks, habits, updateProfile } = useContext(AppContext);
  const toast = useToast();

  // Controlled component states
  const [username, setUsername] = useState(user.username);
  const [email, setEmail] = useState(user.email);
  const [selectedAvatar, setSelectedAvatar] = useState(user.avatar);
  const [editing, setEditing] = useState(false);

  const PREMIUM_AVATARS = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=256&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=256&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=256&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=256&auto=format&fit=crop'
  ];

  const handleProfileSave = (e) => {
    e.preventDefault();
    if (!username.trim()) {
      toast.error('Username cannot be blank!');
      return;
    }
    if (!email.trim()) {
      toast.error('Email cannot be blank!');
      return;
    }

    updateProfile({
      username: username.trim(),
      email: email.trim(),
      avatar: selectedAvatar
    });

    toast.success('Workspace profile updated successfully!');
    setEditing(false);
  };

  // Simple statistics calculations
  const totalTasksCount = tasks.length;
  const completedTasksCount = tasks.filter(t => t.isCompleted).length;
  const totalHabitsCount = habits.length;

  return (
    <div className="profile-layout animate-fade-in">
      <div className="profile-grid">
        {/* Left Side: Avatar block & User details */}
        <Card hoverable={false} className="profile-detail-card">
          <form onSubmit={handleProfileSave} className="profile-detail-form">
            <div className="profile-avatar-section">
              <img className="profile-large-avatar" src={selectedAvatar} alt="Profile Large" />
              {editing && <span className="avatar-edit-lbl">Select Premium Avatar</span>}
              
              {editing && (
                <div className="avatar-selector-grid">
                  {PREMIUM_AVATARS.map((av, idx) => (
                    <img 
                      key={idx}
                      className={`avatar-choice ${selectedAvatar === av ? 'selected' : ''}`}
                      src={av} 
                      alt="Choice" 
                      onClick={() => setSelectedAvatar(av)}
                    />
                  ))}
                </div>
              )}
            </div>

            <div className="profile-inputs-section">
              <div className="form-group">
                <label className="form-label" htmlFor="profile-username">User Name / Identifier</label>
                <div className="input-with-icon">
                  <IoPersonOutline className="input-icon" />
                  <input 
                    id="profile-username"
                    className="form-control"
                    type="text" 
                    value={username} 
                    onChange={(e) => setUsername(e.target.value)}
                    disabled={!editing}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="profile-email">Primary Email</label>
                <div className="input-with-icon">
                  <IoMailOutline className="input-icon" />
                  <input 
                    id="profile-email"
                    className="form-control"
                    type="email" 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={!editing}
                  />
                </div>
              </div>

              <div className="profile-actions">
                {editing ? (
                  <>
                    <Button variant="outline" onClick={() => { setEditing(false); setSelectedAvatar(user.avatar); }}>
                      Cancel
                    </Button>
                    <Button type="submit" variant="primary">
                      Save Profile
                    </Button>
                  </>
                ) : (
                  <Button variant="outline" className="full-width-btn" onClick={() => setEditing(true)}>
                    Edit Custom Profile Details
                  </Button>
                )}
              </div>
            </div>
          </form>
        </Card>

        {/* Right Side: Milestone Achievements & study analytics */}
        <div className="profile-stats-container">
          <Card hoverable={false} title="Productivity Milestones" className="milestone-card">
            <div className="milestones-list">
              <div className="milestone-item">
                <div className="ms-icon gold"><IoRibbonOutline size={26} /></div>
                <div className="ms-details">
                  <span className="ms-title">Certified Deep Focuser</span>
                  <span className="ms-desc">Completed 10 Pomodoro Focus Cycles.</span>
                </div>
              </div>

              <div className="milestone-item">
                <div className="ms-icon bronze"><IoFlameOutline size={26} /></div>
                <div className="ms-details">
                  <span className="ms-title">Consistency Architect</span>
                  <span className="ms-desc">Maintained a study streak higher than 5 days.</span>
                </div>
              </div>

              <div className="milestone-item">
                <div className="ms-icon silver"><IoCheckmarkDoneOutline size={26} /></div>
                <div className="ms-details">
                  <span className="ms-title">Goal Crusher</span>
                  <span className="ms-desc">Successfully completed 15 scheduled tasks.</span>
                </div>
              </div>
            </div>
          </Card>

          <Card hoverable={false} title="Workspace Statistics">
            <div className="workspace-stats-matrix">
              <div className="matrix-item">
                <IoFlameOutline size={22} className="matrix-icon purple" />
                <div className="matrix-vals">
                  <span className="val">{user.studyStreak} Days</span>
                  <span className="lbl">Active Study Streak</span>
                </div>
              </div>

              <div className="matrix-item">
                <IoCheckmarkDoneOutline size={22} className="matrix-icon cyan" />
                <div className="matrix-vals">
                  <span className="val">{completedTasksCount} / {totalTasksCount}</span>
                  <span className="lbl">Scheduled Tasks Solved</span>
                </div>
              </div>

              <div className="matrix-item">
                <IoCalendarClearOutline size={22} className="matrix-icon emerald" />
                <div className="matrix-vals">
                  <span className="val">{totalHabitsCount} Active</span>
                  <span className="lbl">Habit Loops Monitored</span>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
