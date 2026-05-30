import React, { useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCheckCircle, FaExclamationCircle, FaInfoCircle, FaExclamationTriangle, FaTimes } from 'react-icons/fa';
import { AppContext } from '../../context/AppContext';
import '../../styles/toast.css';

export default function ToastContainer() {
  const { toasts, removeToast } = useContext(AppContext);

  const getIcon = (type) => {
    switch (type) {
      case 'success': return <FaCheckCircle className="toast-icon success" />;
      case 'error': return <FaExclamationCircle className="toast-icon error" />;
      case 'warning': return <FaExclamationTriangle className="toast-icon warning" />;
      default: return <FaInfoCircle className="toast-icon info" />;
    }
  };

  return (
    <div className="toast-container no-print">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
            className={`toast-item glass-container border-${toast.type}`}
          >
            <div className="toast-content">
              {getIcon(toast.type)}
              <span className="toast-message">{toast.message}</span>
            </div>
            <button 
              onClick={() => removeToast(toast.id)} 
              className="toast-close"
              aria-label="Dismiss Notification"
            >
              <FaTimes />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
