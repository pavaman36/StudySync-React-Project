import React, { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();

// Default initial tasks for showcasing features
const DEFAULT_TASKS = [
  {
    id: 'task-1',
    title: 'Review Midterm Chemistry Notes',
    subject: 'Chemistry',
    dueDate: new Date(Date.now() + 86400000).toISOString().split('T')[0], // tomorrow
    priority: 'high',
    isCompleted: false,
    description: 'Focus heavily on thermodynamics and electrochemical cell reactions.'
  },
  {
    id: 'task-2',
    title: 'Complete React Hooks Lab Assignment',
    subject: 'Computer Science',
    dueDate: new Date().toISOString().split('T')[0], // today
    priority: 'high',
    isCompleted: true,
    description: 'Ensure custom hooks are utilized for localStorage sync operations.'
  },
  {
    id: 'task-3',
    title: 'Read Chapters 4-6 on Modern Economics',
    subject: 'Economics',
    dueDate: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0], // 3 days from now
    priority: 'medium',
    isCompleted: false,
    description: 'Summarize Keynesian models versus Classical models.'
  },
  {
    id: 'task-4',
    title: 'Solve Calculus Practice Set 5',
    subject: 'Mathematics',
    dueDate: new Date(Date.now() - 86400000 * 2).toISOString().split('T')[0], // overdue
    priority: 'low',
    isCompleted: false,
    description: 'Solve the integration by parts practice questions.'
  }
];

// Default initial habits
const DEFAULT_HABITS = [
  {
    id: 'habit-1',
    name: 'Read 10 Pages',
    streak: 5,
    history: [
      new Date(Date.now() - 86400000).toISOString().split('T')[0],
      new Date(Date.now() - 86400000 * 2).toISOString().split('T')[0],
      new Date(Date.now() - 86400000 * 3).toISOString().split('T')[0],
      new Date(Date.now() - 86400000 * 4).toISOString().split('T')[0],
      new Date(Date.now() - 86400000 * 5).toISOString().split('T')[0]
    ],
    createdAt: new Date(Date.now() - 86400000 * 10).toISOString().split('T')[0]
  },
  {
    id: 'habit-2',
    name: '50 Minutes Deep Focus Work',
    streak: 3,
    history: [
      new Date(Date.now() - 86400000).toISOString().split('T')[0],
      new Date(Date.now() - 86400000 * 2).toISOString().split('T')[0],
      new Date(Date.now() - 86400000 * 3).toISOString().split('T')[0]
    ],
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString().split('T')[0]
  },
  {
    id: 'habit-3',
    name: 'Daily Math Problem Solved',
    streak: 0,
    history: [],
    createdAt: new Date().toISOString().split('T')[0]
  }
];

// Default initial notes
const DEFAULT_NOTES = [
  {
    id: 'note-1',
    title: '💡 CS 101 - React State vs Props Notes',
    content: `## React Key Concepts
      
### State vs Props
- **Props**: Immutable data passed down from parents to child components.
- **State**: Mutable data managed inside a component itself.

*Props Drilling*: The process of passing state through several intermediate components down to a deeply nested target component.
*Context API*: Solves props drilling by creating a global provider.

### Reusable Components Rule
Always extract redundant UI into reusable structures. Make sure they handle dynamic children (\`props.children\`) and apply class merges appropriately.
`,
    category: 'Computer Science',
    updatedAt: new Date().toISOString()
  },
  {
    id: 'note-2',
    title: '🧪 Chemistry Lab Experiment Guidelines',
    content: `# Experiment 4: Galvanic Cells
- Clean zinc and copper electrodes thoroughly with steel wool.
- Make sure salt bridge agar gel is fully cured before operation.
- Standard hydrogen electrode acts as the global reference voltage.
`,
    category: 'Chemistry',
    updatedAt: new Date(Date.now() - 86400000).toISOString()
  }
];

const DEFAULT_SETTINGS = {
  notificationsEnabled: true,
  pomodoroTimerDuration: 25,
  shortBreakDuration: 5,
  longBreakDuration: 15,
  autoStartBreaks: false
};

const DEFAULT_USER = {
  username: 'Alex Miller',
  email: 'alex@studysync.ai',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop',
  joinedDate: 'May 2026',
  studyStreak: 12
};

export function AppProvider({ children }) {
  // --- STATE INITIALIZATION WITH LOCAL STORAGE SYNC ---
  const [user, setUser] = useState(() => {
    const data = localStorage.getItem('studysync_user');
    return data ? JSON.parse(data) : DEFAULT_USER;
  });

  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('studysync_auth') === 'true';
  });

  const [tasks, setTasks] = useState(() => {
    const data = localStorage.getItem('studysync_tasks');
    return data ? JSON.parse(data) : DEFAULT_TASKS;
  });

  const [habits, setHabits] = useState(() => {
    const data = localStorage.getItem('studysync_habits');
    return data ? JSON.parse(data) : DEFAULT_HABITS;
  });

  const [notes, setNotes] = useState(() => {
    const data = localStorage.getItem('studysync_notes');
    return data ? JSON.parse(data) : DEFAULT_NOTES;
  });

  const [settings, setSettings] = useState(() => {
    const data = localStorage.getItem('studysync_settings');
    return data ? JSON.parse(data) : DEFAULT_SETTINGS;
  });

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('studysync_theme') || 'dark';
  });

  // Dynamic state for Toast notifications (Not stored in localStorage)
  const [toasts, setToasts] = useState([]);

  // --- LOCAL STORAGE EFFECTS ---
  useEffect(() => {
    localStorage.setItem('studysync_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('studysync_auth', String(isAuthenticated));
  }, [isAuthenticated]);

  useEffect(() => {
    localStorage.setItem('studysync_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('studysync_habits', JSON.stringify(habits));
  }, [habits]);

  useEffect(() => {
    localStorage.setItem('studysync_notes', JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    localStorage.setItem('studysync_settings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('studysync_theme', theme);
    // Apply styling hook class to body
    if (theme === 'light') {
      document.body.classList.add('light-theme');
    } else {
      document.body.classList.remove('light-theme');
    }
  }, [theme]);

  // --- ACTIONS & MUTATORS ---

  // Auth Operations
  const loginUser = (email, password) => {
    // Basic Mock Validation
    if (!email || !password) return { success: false, message: 'All fields are required!' };
    
    // Simulate valid log in
    setIsAuthenticated(true);
    const mockUser = {
      ...user,
      email: email,
      username: email.split('@')[0].toUpperCase(),
    };
    setUser(mockUser);
    return { success: true };
  };

  const signupUser = (username, email, password) => {
    if (!username || !email || !password) return { success: false, message: 'All fields are required!' };
    
    setIsAuthenticated(true);
    const newUser = {
      username,
      email,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=256&auto=format&fit=crop',
      joinedDate: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
      studyStreak: 1
    };
    setUser(newUser);
    return { success: true };
  };

  const logoutUser = () => {
    setIsAuthenticated(false);
  };

  const updateProfile = (profileData) => {
    setUser(prev => ({
      ...prev,
      ...profileData
    }));
  };

  // Study Planner CRUD
  const addTask = (taskData) => {
    const newTask = {
      id: 'task-' + Date.now(),
      isCompleted: false,
      ...taskData
    };
    setTasks(prev => [newTask, ...prev]);
    return newTask;
  };

  const updateTask = (id, taskData) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, ...taskData } : t));
  };

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const toggleTaskCompletion = (id) => {
    setTasks(prev => prev.map(t => {
      if (t.id === id) {
        const nextState = !t.isCompleted;
        if (nextState) {
          addToast(`Task completed! +10 Productivity Points`, 'success');
        }
        return { ...t, isCompleted: nextState };
      }
      return t;
    }));
  };

  // Habit Tracker Actions
  const addHabit = (name) => {
    const newHabit = {
      id: 'habit-' + Date.now(),
      name,
      streak: 0,
      history: [],
      createdAt: new Date().toISOString().split('T')[0]
    };
    setHabits(prev => [...prev, newHabit]);
    return newHabit;
  };

  const deleteHabit = (id) => {
    setHabits(prev => prev.filter(h => h.id !== id));
  };

  const toggleHabitCompletion = (id, dateStr) => {
    setHabits(prev => prev.map(habit => {
      if (habit.id === id) {
        let nextHistory = [...habit.history];
        const index = nextHistory.indexOf(dateStr);
        let completedToday = false;

        if (index > -1) {
          // Undo completion
          nextHistory.splice(index, 1);
        } else {
          // Completed
          nextHistory.push(dateStr);
          completedToday = true;
          addToast(`Habit "${habit.name}" completed! Keep it up! 🔥`, 'success');
        }

        // Recompute Streak count
        const calculatedStreak = calculateStreak(nextHistory);

        return {
          ...habit,
          history: nextHistory,
          streak: calculatedStreak
        };
      }
      return habit;
    }));
  };

  // Helper function to calculate streak for habit completion dates
  const calculateStreak = (historyDates) => {
    if (historyDates.length === 0) return 0;
    
    // Sort descending
    const sorted = [...historyDates].sort((a, b) => new Date(b) - new Date(a));
    const todayStr = new Date().toISOString().split('T')[0];
    const yesterdayStr = new Date(Date.now() - 86400000).toISOString().split('T')[0];

    // If the latest completion isn't today or yesterday, streak is broken
    const latest = sorted[0];
    if (latest !== todayStr && latest !== yesterdayStr) {
      return 0;
    }

    let streak = 0;
    let checkDate = new Date(latest);

    for (let i = 0; i < sorted.length; i++) {
      const current = new Date(sorted[i]);
      const diffTime = Math.abs(checkDate - current);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays === 0 || diffDays === 1) {
        streak++;
        checkDate = current;
      } else {
        break; // gap in dates, streak breaks
      }
    }
    return streak;
  };

  // Notes Section CRUD
  const addNote = (title, content, category) => {
    const newNote = {
      id: 'note-' + Date.now(),
      title: title || 'Untitled Note',
      content: content || '',
      category: category || 'General',
      updatedAt: new Date().toISOString()
    };
    setNotes(prev => [newNote, ...prev]);
    return newNote;
  };

  const updateNote = (id, noteData) => {
    setNotes(prev => prev.map(n => n.id === id ? { ...n, ...noteData, updatedAt: new Date().toISOString() } : n));
  };

  const deleteNote = (id) => {
    setNotes(prev => prev.filter(n => n.id !== id));
  };

  // Settings & Theme
  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const updateSettings = (newSettings) => {
    setSettings(prev => ({
      ...prev,
      ...newSettings
    }));
    addToast('Settings saved successfully!', 'success');
  };

  const resetAllData = () => {
    setTasks(DEFAULT_TASKS);
    setHabits(DEFAULT_HABITS);
    setNotes(DEFAULT_NOTES);
    setSettings(DEFAULT_SETTINGS);
    setUser(DEFAULT_USER);
    setTheme('dark');
    addToast('All application data reset to defaults!', 'warning');
  };

  // Toast System
  const addToast = (message, type = 'info', duration = 3000) => {
    const id = 'toast-' + Date.now() + Math.random().toString(36).substr(2, 4);
    setToasts(prev => [...prev, { id, message, type, duration }]);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  return (
    <AppContext.Provider
      value={{
        // Authentication state
        user,
        isAuthenticated,
        loginUser,
        signupUser,
        logoutUser,
        updateProfile,

        // Study Tasks state
        tasks,
        addTask,
        updateTask,
        deleteTask,
        toggleTaskCompletion,

        // Habit Tracker state
        habits,
        addHabit,
        deleteHabit,
        toggleHabitCompletion,

        // Notes state
        notes,
        addNote,
        updateNote,
        deleteNote,

        // App configs
        settings,
        theme,
        toggleTheme,
        updateSettings,
        resetAllData,

        // Notification Toasts
        toasts,
        addToast,
        removeToast
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
