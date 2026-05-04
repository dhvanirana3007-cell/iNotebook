import React from 'react';

const Alert = ({ alert }) => {
  if (!alert) return null;
  const type = alert.type === 'danger' ? 'danger' : alert.type;
  const icons = { success: '✓', danger: '✕', warning: '⚠' };
  return (
    <div className="in-alert-wrapper">
      <div className={`in-alert ${type}`}>
        <span>{icons[type] || '•'}</span>
        {alert.msg}
      </div>
    </div>
  );
};

export default Alert;
