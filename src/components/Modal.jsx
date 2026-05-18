import React, { useEffect, useRef } from 'react';
import { IoCloseOutline } from 'react-icons/io5';
import Button from './Button';
import './Modal.css';

/**
 * Reusable Modal component
 * Demonstrates: Event bubbling control (stopPropagation) and DOM focus management (useRef)
 * @param {boolean} isOpen - Conditional toggle
 * @param {function} onClose - Closes the modal
 * @param {string} title - Optional title
 */
export default function Modal({
  children,
  isOpen,
  onClose,
  title,
  size = 'md'
}) {
  const closeButtonRef = useRef(null);

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
      // Accessibility focus shift (useRef)
      if (closeButtonRef.current) {
        closeButtonRef.current.focus();
      }
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div 
      className="modal-overlay animate-fade-in"
      onClick={onClose} /* Clicking backdrop triggers onClose */
    >
      <div 
        className={`modal-container modal-${size} animate-slide-up`}
        /* 
          CRITICAL CONCEPT DEMONSTRATED: event.stopPropagation()
          Intercepts event bubbling so clicks inside the modal card 
          do NOT bubble up to trigger the onClose handler on modal-overlay!
        */
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          {title && <h3 className="modal-title">{title}</h3>}
          <button 
            ref={closeButtonRef}
            className="modal-close-btn" 
            onClick={onClose}
            aria-label="Close modal"
          >
            <IoCloseOutline size={22} />
          </button>
        </div>
        <div className="modal-body">
          {children}
        </div>
      </div>
    </div>
  );
}
