import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { useToast } from '../hooks/useToast';
import { 
  IoSunnyOutline, 
  IoMoonOutline, 
  IoTimerOutline, 
  IoVolumeHighOutline, 
  IoRefreshCircleOutline,
  IoShieldCheckmarkOutline
} from 'react-icons/io5';
import Button from '../components/Button';
import Card from '../components/Card';
import './Settings.css';

export default function Settings() {
  const { settings, theme, toggleTheme, updateSettings, resetAllData } = useContext(AppContext);
  const toast = useToast();

  // Controlled component states
  const [pomoDuration, setPomoDuration] = useState(settings.pomodoroTimerDuration);
  const [breakDuration, setBreakDuration] = useState(settings.shortBreakDuration);
  const [autoBreaks, setAutoBreaks] = useState(settings.autoStartBreaks);

  const handleSaveSettings = (e) => {
    e.preventDefault();
    if (pomoDuration < 5 || pomoDuration > 90) {
      toast.error('Pomodoro timer duration must be between 5 and 90 minutes!');
      return;
    }
    if (breakDuration < 1 || breakDuration > 30) {
      toast.error('Break duration must be between 1 and 30 minutes!');
      return;
    }

    updateSettings({
      pomodoroTimerDuration: parseInt(pomoDuration),
      shortBreakDuration: parseInt(breakDuration),
      autoStartBreaks: autoBreaks
    });
  };

  const handleFullReset = () => {
    const confirm = window.confirm('🚨 WARNING: This will completely erase all your custom study schedules, active notes, and habit logs. Do you wish to continue?');
    if (confirm) {
      resetAllData();
    }
  };

  return (
    <div className="settings-layout animate-fade-in">
      <div className="settings-grid">
        {/* Left Side: General theme and study configs */}
        <form onSubmit={handleSaveSettings} className="settings-form-wrapper">
          <Card hoverable={false} title="Pomodoro Timer Configurations">
            <div className="settings-section-body">
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="settings-pomo">Study Duration (Minutes)</label>
                  <div className="input-with-icon">
                    <IoTimerOutline className="input-icon" />
                    <input 
                      id="settings-pomo"
                      className="form-control"
                      type="number" 
                      min="5" 
                      max="90"
                      value={pomoDuration} 
                      onChange={(e) => setPomoDuration(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="settings-break">Short Break Duration (Minutes)</label>
                  <div className="input-with-icon">
                    <IoTimerOutline className="input-icon" />
                    <input 
                      id="settings-break"
                      className="form-control"
                      type="number" 
                      min="1" 
                      max="30"
                      value={breakDuration} 
                      onChange={(e) => setBreakDuration(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group row-checkbox">
                <label className="checkbox-label">
                  <input 
                    type="checkbox" 
                    checked={autoBreaks}
                    onChange={(e) => setAutoBreaks(e.target.checked)}
                  />
                  <span>Auto-start next focus breaks immediately</span>
                </label>
              </div>

              <div className="settings-actions">
                <Button type="submit" variant="primary">
                  Save Configurations
                </Button>
              </div>
            </div>
          </Card>
        </form>

        {/* Right Side: Theme controls and Danger actions */}
        <div className="settings-sidebar-col">
          {/* Theme Toggling Card */}
          <Card hoverable={false} title="Interface Aesthetics">
            <div className="theme-toggle-settings">
              <p className="theme-settings-desc">Choose between deep space dark mode or clean minimal light mode aesthetics.</p>
              
              <div className="theme-buttons-row">
                <button 
                  className={`theme-pick-btn ${theme === 'dark' ? 'active' : ''}`}
                  onClick={() => { if (theme === 'light') toggleTheme(); }}
                >
                  <IoMoonOutline size={20} />
                  <span>Deep Dark Mode</span>
                </button>

                <button 
                  className={`theme-pick-btn ${theme === 'light' ? 'active' : ''}`}
                  onClick={() => { if (theme === 'dark') toggleTheme(); }}
                >
                  <IoSunnyOutline size={20} />
                  <span>Minimal Light Mode</span>
                </button>
              </div>
            </div>
          </Card>

          {/* Danger Zone / Reset all state */}
          <Card hoverable={false} title="Danger System Control" className="danger-zone-card">
            <div className="danger-zone-body">
              <div className="danger-left-info">
                <IoRefreshCircleOutline size={36} className="danger-icon" />
                <div className="danger-lbls">
                  <h4>Reset Application Workspace Data</h4>
                  <p>Completely flush cache and restore initial default study schedules, habits, and notes.</p>
                </div>
              </div>
              
              <Button variant="danger" className="reset-btn-danger" onClick={handleFullReset}>
                Reset All Workspace Data
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
