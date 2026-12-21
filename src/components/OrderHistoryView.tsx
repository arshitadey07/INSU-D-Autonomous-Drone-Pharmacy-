import React from 'react';
import { OrderItem } from '../data/mockData';

interface OrderHistoryViewProps {
  orders: OrderItem[];
  onOpenInvoice: (order: OrderItem) => void;
  onTrackRadar: () => void;
}

export const OrderHistoryView: React.FC<OrderHistoryViewProps> = ({
  orders,
  onOpenInvoice,
  onTrackRadar,
}) => {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-8 space-y-6">
      {/* Top Header Card */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#ffffff] dark:bg-[#0f172a] p-6 rounded-3xl shadow-sm border border-[#bfc7d2]/30 dark:border-slate-800 transition-colors">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold text-[#131b2e] dark:text-white tracking-tight">
            Patient Flight Manifest &amp; Invoices
          </h2>
          <p className="text-xs text-[#3f4850] dark:text-slate-400">
            CDSCO compliant immutable audit logs with real temperature flight readings and GPS landing coordinates under 1 hour.
          </p>
        </div>
      </div>

      {/* Manifest Entries */}
      <div className="space-y-4">
        {orders.map((order) => (
          <div
            key={order.id}
            className="p-5 rounded-2xl bg-[#ffffff] dark:bg-[#0f172a] shadow-sm border border-[#bfc7d2]/30 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-[#006194]/40 dark:hover:border-[#38bdf8]/40 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                  order.status === 'In-Flight'
                    ? 'bg-[#38bdf8]/20 text-[#006194] dark:text-[#38bdf8]'
                    : 'bg-[#006194]/10 dark:bg-sky-950 text-[#006194] dark:text-[#38bdf8]'
                }`}
              >
                <span className="material-symbols-outlined text-2xl">
                  {order.status === 'In-Flight' ? 'flight_takeoff' : 'flight_land'}
                </span>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm font-bold text-[#131b2e] dark:text-white">
                    SOLARIS Flight #{order.flightMission}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold ${
                      order.status === 'Delivered'
                        ? 'bg-[#059669]/10 dark:bg-emerald-950/60 text-[#059669] dark:text-[#34d399]'
                        : 'bg-[#cce5ff] dark:bg-sky-950 text-[#001d31] dark:text-sky-200'
                    }`}
                  >
                    {order.status}
                  </span>
                </div>

                <span className="text-xs text-[#3f4850] dark:text-slate-400 block">
                  {order.items.map((i) => `${i.name} (x${i.qty})`).join(', ')} • Delivered in{' '}
                  {order.flightTimeMin} mins • {order.tempRecord}
                </span>

                <span className="text-[11px] text-[#707881] dark:text-slate-400 font-mono block">
                  {order.orderDate} • {order.landingBeacon}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <span className="font-mono text-base font-bold text-[#131b2e] dark:text-white">
                ${order.total.toFixed(2)}
              </span>

              {order.status === 'In-Flight' ? (
                <button
                  onClick={onTrackRadar}
                  className="px-3.5 py-2 rounded-xl bg-[#006194] dark:bg-[#0284c7] text-white text-xs font-bold hover:bg-[#007bb9] dark:hover:bg-[#0369a1] transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <span className="material-symbols-outlined text-base">radar</span>
                  <span>Track Radar</span>
                </button>
              ) : (
                <button
                  onClick={() => onOpenInvoice(order)}
                  className="px-3.5 py-2 rounded-xl bg-[#eaedff] dark:bg-slate-800 text-[#006194] dark:text-[#38bdf8] text-xs font-bold hover:bg-[#dae2fd] dark:hover:bg-slate-700 transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-base">receipt</span>
                  <span>Invoice PDF</span>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
