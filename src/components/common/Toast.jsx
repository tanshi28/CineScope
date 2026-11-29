import React, { useEffect, useState } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import './Toast.css';

const ICONS = {
  success: <CheckCircle2 size={20} className="toast__icon toast__icon--success" />,
  error:   <AlertCircle size={20} className="toast__icon toast__icon--error" />,
  info:    <Info size={20} className="toast__icon toast__icon--info" />,
};

export default function Toast({ notification }) {
  const [visible, setVisible] = useState(false);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    setVisible(true);
    setClosing(false);

    const timer = setTimeout(() => {
      setClosing(true);
      setTimeout(() => setVisible(false), 300);
    }, 3200);

    return () => clearTimeout(timer);
  }, [notification?.id]);

  if (!notification || !visible) return null;

  const handleClose = () => {
    setClosing(true);
    setTimeout(() => setVisible(false), 300);
  };

  return (
    <div
      className={`toast toast--${notification.type || 'success'} ${
        closing ? 'toast--out' : 'toast--in'
      }`}
      role="alert"
    >
      <div className="toast__content">
        {ICONS[notification.type] || ICONS.success}
        <span className="toast__message">{notification.message}</span>
        <button
          className="toast__close"
          onClick={handleClose}
          aria-label="Close notification"
        >
          <X size={15} />
        </button>
      </div>
      <div className="toast__progress" />
    </div>
  );
}
