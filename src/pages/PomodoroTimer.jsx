import React, { useState, useEffect, useRef, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { useToast } from '../hooks/useToast';
import { 
  IoPlayOutline, 
  IoPauseOutline, 
  IoRefreshOutline, 
  IoVolumeHighOutline, 
  IoVolumeMuteOutline,
  IoBookOutline,
  IoCafeOutline
} from 'react-icons/io5';
import Button from '../components/Button';
import Card from '../components/Card';
import ProgressBar from '../components/ProgressBar';
import './PomodoroTimer.css';

export default function PomodoroTimer() {
  const { settings, addToast } = useContext(AppContext);
  const toast = useToast();

  // Load duration from global settings
  const studyDurationSec = (settings.pomodoroTimerDuration || 25) * 60;
  const breakDurationSec = (settings.shortBreakDuration || 5) * 60;

  // States
  const [timeLeft, setTimeLeft] = useState(studyDurationSec);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState('study'); // study, break
  const [sessionsCompleted, setSessionsCompleted] = useState(0);
  const [isMuted, setIsMuted] = useState(false);

  // useRef hooks
  const intervalRef = useRef(null);
  const audioRef = useRef(null);

  // Sync with global settings when page loads or settings change
  useEffect(() => {
    setTimeLeft(mode === 'study' ? studyDurationSec : breakDurationSec);
  }, [settings, mode, studyDurationSec, breakDurationSec]);

  // Tab Title Update side-effect (useEffect)
  useEffect(() => {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    const timeStr = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    
    document.title = `${timeStr} | ${mode === 'study' ? 'Focus Cycle' : 'Rest Break'} | StudySync AI`;

    return () => {
      document.title = 'StudySync AI'; // Restore on unmount
    };
  }, [timeLeft, mode]);

  // Core Timer Ticker loop using useRef
  useEffect(() => {
    if (isActive) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prevTime) => {
          if (prevTime <= 1) {
            handleCycleCompletion();
            return 0;
          }
          return prevTime - 1;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current); // Cleanup on unmount
  }, [isActive]);

  const handleCycleCompletion = () => {
    setIsActive(false);
    clearInterval(intervalRef.current);

    // Audio chime playback
    if (!isMuted && audioRef.current) {
      audioRef.current.play().catch(err => console.log('Chime playback interrupted:', err));
    }

    if (mode === 'study') {
      setSessionsCompleted(prev => prev + 1);
      toast.success('Focus session completed! Time for a short break. ☕');
      setMode('break');
      setTimeLeft(breakDurationSec);
    } else {
      toast.success('Break finished! Let\'s tackle your tasks. 💪');
      setMode('study');
      setTimeLeft(studyDurationSec);
    }
  };

  const handleStartPause = () => {
    setIsActive(!isActive);
  };

  const handleReset = () => {
    setIsActive(false);
    clearInterval(intervalRef.current);
    setTimeLeft(mode === 'study' ? studyDurationSec : breakDurationSec);
    toast.info('Timer reset.');
  };

  const handleModeChange = (newMode) => {
    setIsActive(false);
    clearInterval(intervalRef.current);
    setMode(newMode);
    setTimeLeft(newMode === 'study' ? studyDurationSec : breakDurationSec);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  // Progress calculated
  const totalDuration = mode === 'study' ? studyDurationSec : breakDurationSec;
  const currentProgress = totalDuration - timeLeft;

  return (
    <div className="pomodoro-layout animate-fade-in">
      <Card hoverable={false} className="pomodoro-console-card">
        {/* Invisible Synthesized Notification Sound */}
        <audio 
          ref={audioRef} 
          src="https://actions.google.com/sounds/v1/alarms/digital_watch_alarm_long.ogg" 
          preload="auto"
        />

        {/* Mode Selector Horizontal tabs */}
        <div className="pomo-mode-tabs">
          <button 
            className={`pomo-tab ${mode === 'study' ? 'active-study' : ''}`}
            onClick={() => handleModeChange('study')}
          >
            <IoBookOutline size={18} />
            <span>Study Session</span>
          </button>
          
          <button 
            className={`pomo-tab ${mode === 'break' ? 'active-break' : ''}`}
            onClick={() => handleModeChange('break')}
          >
            <IoCafeOutline size={18} />
            <span>Short Break</span>
          </button>
        </div>

        {/* Dial ring Timer UI */}
        <div className="pomo-timer-display-box">
          <div className="pomo-timer-ring">
            <svg className="ring-svg" viewBox="0 0 100 100">
              <circle className="ring-track" cx="50" cy="50" r="45" />
              <circle 
                className={`ring-progress ${mode === 'study' ? 'ring-study' : 'ring-break'}`} 
                cx="50" 
                cy="50" 
                r="45" 
                style={{
                  strokeDasharray: 283,
                  strokeDashoffset: 283 - (283 * currentProgress) / totalDuration
                }}
              />
            </svg>
            <div className="pomo-timer-content">
              <span className="pomo-time-label">{formatTime(timeLeft)}</span>
              <span className="pomo-mode-label">{mode === 'study' ? 'DEEP FOCUS' : 'REST CYCLE'}</span>
            </div>
          </div>
        </div>

        {/* Controls action toolbar */}
        <div className="pomo-controls">
          <button 
            className="pomo-btn pomo-mute-btn" 
            onClick={() => setIsMuted(!isMuted)}
            title={isMuted ? 'Unmute alert sound' : 'Mute alert sound'}
          >
            {isMuted ? <IoVolumeMuteOutline size={22} /> : <IoVolumeHighOutline size={22} />}
          </button>

          <Button 
            variant={mode === 'study' ? 'primary' : 'secondary'} 
            size="lg" 
            className="pomo-play-btn"
            onClick={handleStartPause}
          >
            {isActive ? (
              <>
                <IoPauseOutline size={20} /> Pause Focus
              </>
            ) : (
              <>
                <IoPlayOutline size={20} /> Start Focus
              </>
            )}
          </Button>

          <button 
            className="pomo-btn pomo-reset-btn" 
            onClick={handleReset}
            title="Reset Timer"
          >
            <IoRefreshOutline size={22} />
          </button>
        </div>

        {/* Focus sessions completed footer stats */}
        <div className="pomo-console-footer">
          <div className="footer-stat-box">
            <span className="lbl">Completed Sessions</span>
            <span className="val">{sessionsCompleted} 🔥</span>
          </div>
          <div className="footer-stat-box">
            <span className="lbl">Total Focus Time</span>
            <span className="val">{sessionsCompleted * (settings.pomodoroTimerDuration || 25)} mins</span>
          </div>
        </div>
      </Card>
    </div>
  );
}
