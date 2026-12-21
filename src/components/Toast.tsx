import React from 'react';

interface ToastProps {
  message: string | null;
}

export const Toast: React.FC<ToastProps> = ({ message }) => {
  if (!message) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-sm bg-[#020617] text-white px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-[#38bdf8]/30 animate-in fade-in slide-in-from-bottom-5 duration-200">
      <span className="material-symbols-outlined text-[#38bdf8] text-xl">
        check_circle
      </span>
      <span className="text-xs font-medium text-[#dae2fd]">{message}</span>
    </div>
  );
};
