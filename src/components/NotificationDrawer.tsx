import React from 'react';

interface NotificationItem {
  id: string;
  title: string;
  detail: string;
  time: string;
  type: string;
}

interface NotificationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: NotificationItem[];
  onClear: () => void;
}

export const NotificationDrawer: React.FC<NotificationDrawerProps> = ({
  isOpen,
  onClose,
  notifications,
  onClear,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#020617]/70 backdrop-blur-sm flex justify-end">
      <div className="w-full max-w-md bg-[#ffffff] dark:bg-[#0f172a] h-full shadow-2xl flex flex-col justify-between border-l border-[#bfc7d2]/30 dark:border-slate-800 animate-in slide-in-from-right duration-300">
        <div className="p-4 sm:p-5 bg-[#f2f3ff] dark:bg-slate-800/80 flex items-center justify-between border-b border-[#bfc7d2]/30 dark:border-slate-700">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#006194] dark:text-[#38bdf8] text-xl">
              notifications_active
            </span>
            <span className="text-sm font-bold text-[#131b2e] dark:text-white">Telemetry &amp; Mission Logs</span>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#eaedff] dark:bg-slate-700 hover:bg-[#dae2fd] dark:hover:bg-slate-600 flex items-center justify-center text-[#131b2e] dark:text-white cursor-pointer"
          >
            <span className="material-symbols-outlined text-lg">close</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {notifications.length === 0 ? (
            <div className="p-8 text-center text-[#707881] dark:text-slate-400 text-xs">
              No new flight or clinical notices.
            </div>
          ) : (
            notifications.map((item) => (
              <div
                key={item.id}
                className="p-3.5 rounded-xl bg-[#f2f3ff] dark:bg-slate-800/80 space-y-1 border border-[#bfc7d2]/20 dark:border-slate-700"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#006194] dark:text-[#38bdf8] flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">
                      {item.type === 'flight'
                        ? 'flight_takeoff'
                        : item.type === 'cryo'
                        ? 'ac_unit'
                        : 'verified'}
                    </span>
                    {item.title}
                  </span>
                  <span className="font-mono text-[10px] text-[#707881] dark:text-slate-400">{item.time}</span>
                </div>
                <p className="text-xs text-[#3f4850] dark:text-slate-300 leading-relaxed">{item.detail}</p>
              </div>
            ))
          )}
        </div>

        <div className="p-4 bg-[#f2f3ff] dark:bg-slate-800/80 text-center border-t border-[#bfc7d2]/20 dark:border-slate-700">
          <button
            onClick={onClear}
            className="font-mono text-xs text-[#707881] dark:text-slate-400 hover:text-[#006194] dark:hover:text-[#38bdf8] uppercase font-bold cursor-pointer"
          >
            Mark All As Read
          </button>
        </div>
      </div>
    </div>
  );
};
