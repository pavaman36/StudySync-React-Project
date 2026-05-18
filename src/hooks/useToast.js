import { useContext } from 'react';
import { AppContext } from '../context/AppContext';

/**
 * Custom hook to dispatch toast notifications
 */
export function useToast() {
  const context = useContext(AppContext);
  
  if (!context) {
    throw new Error('useToast must be used within an AppProvider');
  }

  const { addToast } = context;

  const showToast = (message, type = 'info', duration = 3000) => {
    addToast(message, type, duration);
  };

  return {
    success: (msg, dur) => showToast(msg, 'success', dur),
    error: (msg, dur) => showToast(msg, 'danger', dur),
    warning: (msg, dur) => showToast(msg, 'warning', dur),
    info: (msg, dur) => showToast(msg, 'info', dur),
    show: showToast
  };
}
