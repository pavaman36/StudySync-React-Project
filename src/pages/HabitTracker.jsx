import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { useToast } from '../hooks/useToast';
import { 
  IoAddOutline, 
  IoFlame, 
  IoCheckmarkCircle, 
  IoCloseCircle, 
  IoTrashOutline,
  IoAlertCircleOutline
} from 'react-icons/io5';
import Button from '../components/Button';
import Card from '../components/Card';
import Modal from '../components/Modal';
import './HabitTracker.css';

export default function HabitTracker() {
  const { habits, addHabit, deleteHabit, toggleHabitCompletion } = useContext(AppContext);
  const toast = useToast();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [habitName, setHabitName] = useState('');

  // Get date strings for the past 7 days (including today)
  const getPast7Days = () => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      days.push({
        dateStr: date.toISOString().split('T')[0],
        dayName: date.toLocaleDateString('default', { weekday: 'short' }),
        dateLabel: date.getDate()
      });
    }
    return days;
  };

  const past7Days = getPast7Days();

  const handleCreateHabitSubmit = (e) => {
    e.preventDefault();
    if (!habitName.trim()) {
      toast.error('Habit name cannot be empty!');
      return;
    }

    addHabit(habitName.trim());
    toast.success(`Habit "${habitName}" is now active!`);
    setHabitName('');
    setIsModalOpen(false);
  };

  const handleDelete = (id, name) => {
    deleteHabit(id);
    toast.warning(`Deleted habit: "${name}"`);
  };

  return (
    <div className="habit-layout animate-fade-in">
      {/* Tracker Header */}
      <div className="habit-toolbar glass-panel">
        <div className="habit-intro">
          <h3>Daily Routines Grid</h3>
          <p>Complete daily task rings to secure active streaks. Streaks automatically reset on gaps.</p>
        </div>
        <Button variant="primary" onClick={() => setIsModalOpen(true)}>
          <IoAddOutline size={18} /> Add Daily Habit
        </Button>
      </div>

      {/* Habits Grid list */}
      {habits.length === 0 ? (
        <div className="empty-habits glass-panel">
          <IoAlertCircleOutline size={40} />
          <h3>No Active Habits</h3>
          <p>Establish a regular routine (e.g. read, exercise, write, study) by adding a habit!</p>
        </div>
      ) : (
        <div className="habits-list-wrapper">
          {habits.map((habit) => (
            <Card key={habit.id} hoverable={true} className="habit-tracker-card">
              <div className="habit-card-header">
                <div className="habit-info-block">
                  <h4 className="habit-name">{habit.name}</h4>
                  <span className="habit-start-date">Active since: {habit.createdAt}</span>
                </div>

                <div className="habit-card-right">
                  {/* Fire Streak indicator */}
                  <div className={`habit-streak-badge ${habit.streak > 0 ? 'glowing' : ''}`} title="Current Completion Streak">
                    <IoFlame size={20} className="streak-fire" />
                    <span>{habit.streak} Day Streak</span>
                  </div>

                  <button 
                    className="habit-delete-btn" 
                    onClick={() => handleDelete(habit.id, habit.name)}
                    title="Remove Habit"
                  >
                    <IoTrashOutline size={18} />
                  </button>
                </div>
              </div>

              {/* Weekly Checklist Horizontal Matrix */}
              <div className="habit-weekly-grid">
                {past7Days.map((day) => {
                  const isCompleted = habit.history.includes(day.dateStr);
                  const isToday = day.dateStr === new Date().toISOString().split('T')[0];

                  return (
                    <div 
                      key={day.dateStr} 
                      className={`habit-day-col ${isToday ? 'current-day' : ''}`}
                    >
                      <span className="habit-day-name">{day.dayName}</span>
                      <span className="habit-day-num">{day.dateLabel}</span>
                      
                      <button
                        className={`habit-check-btn ${isCompleted ? 'checked' : 'unchecked'}`}
                        onClick={() => toggleHabitCompletion(habit.id, day.dateStr)}
                        title={`Toggle completion for ${day.dateStr}`}
                      >
                        {isCompleted ? (
                          <IoCheckmarkCircle size={30} className="success-color-icon" />
                        ) : (
                          <IoCloseCircle size={30} className="unchecked-color-icon" />
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* CREATE NEW HABIT MODAL */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Scaffold New Habit Tracker">
        <form onSubmit={handleCreateHabitSubmit} className="habit-form">
          <div className="form-group">
            <label className="form-label" htmlFor="habit-title">Habit Name / Activity</label>
            <input 
              id="habit-title"
              className="form-control"
              type="text" 
              placeholder="e.g. Solve 5 Leetcode Problems, Drink 3L Water"
              value={habitName}
              onChange={(e) => setHabitName(e.target.value)}
              autoFocus
            />
          </div>

          <div className="modal-actions">
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit" variant="primary">Create Habit Loop</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
