import React from 'react';
import { IconAlertCircle } from '@tabler/icons-react';

export default function Alert({ type = 'info', message, onClose }) {
  const bgColor = {
    success: 'bg-green-100 border-green-300',
    error: 'bg-red-100 border-red-300',
    warning: 'bg-yellow-100 border-yellow-300',
    info: 'bg-blue-100 border-blue-300',
  }[type];

  const textColor = {
    success: 'text-green-800',
    error: 'text-red-800',
    warning: 'text-yellow-800',
    info: 'text-blue-800',
  }[type];

  return (
    <div className={`border ${bgColor} ${textColor} px-4 py-3 rounded-lg flex items-center gap-3 mb-4`}>
      <IconAlertCircle size={20} />
      <span>{message}</span>
      {onClose && (
        <button onClick={onClose} className="ml-auto text-lg font-bold">
          ×
        </button>
      )}
    </div>
  );
}
