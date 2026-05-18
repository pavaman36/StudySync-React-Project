import React, { useContext, useEffect } from 'react';
import { AppContext } from '../context/AppContext';
import { 
  IoCheckmarkCircleOutline, 
  IoCloseCircleOutline, 
  IoWarningOutline, 
  IoInformationCircleOutline,
  IoCloseOutline
} from 'react-icons/io5';
import './Toast.css';

export default function ToastContainer() {
  const { toasts, removeToast } = useContext(AppContext);

  return (
    <div className="toast-wrapper">
      {toasts.map((toast) => (
        <ToastItem 
          key={toast.id} 
          toast={toast} 
          onClose={() => removeToast(toast.id)} 
        />
      ))}
    </div>
  );
}

function ToastItem({ toast, onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, toast.duration || 3000);

    return () => clearTimeout(timer);
  }, [toast, onClose]);

  const getIcon = () => {
    switch (toast.type) {
      case 'success':
        return <IoCheckmarkCircleOutline className="toast-icon success-color" size={20} />;
      case 'danger':
        return <IoCloseCircleOutline className="toast-icon danger-color" size={20} />;
      case 'warning':
        return <IoWarningOutline className="toast-icon warning-color" size={20} />;
      default:
        return <IoInformationCircleOutline className="toast-icon info-color" size={20} />;
    }
  };

  return (
    <div className={`toast-item toast-${toast.type} animate-slide-in-right`}>
      {getIcon()}
      <div className="toast-message">{toast.message}</div>
      <button className="toast-close" onClick={onClose}>
        <IoCloseOutline size={16} />
      </button>
    </div>
  );
}
