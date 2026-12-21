import React from 'react';
import { LOGO_URL, OrderItem } from '../data/mockData';

interface InvoiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  order: OrderItem | null;
}

export const InvoiceModal: React.FC<InvoiceModalProps> = ({
  isOpen,
  onClose,
  order,
}) => {
  if (!isOpen || !order) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#020617]/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative w-full max-w-2xl bg-[#ffffff] dark:bg-[#0f172a] rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col border border-[#bfc7d2]/30 dark:border-slate-800 animate-in fade-in zoom-in-95 duration-200">
        {/* Modal Top Bar */}
        <div className="p-4 bg-[#f2f3ff] dark:bg-slate-800/80 flex items-center justify-between border-b border-[#bfc7d2]/30 dark:border-slate-700">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#006194] dark:text-[#38bdf8]">receipt_long</span>
            <span className="text-sm font-bold text-[#131b2e] dark:text-white">
              Official CDSCO Clinical Manifest &amp; Tax Invoice
            </span>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#eaedff] dark:bg-slate-700 hover:bg-[#dae2fd] dark:hover:bg-slate-600 flex items-center justify-center text-[#131b2e] dark:text-white transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-lg">close</span>
          </button>
        </div>

        {/* Printable Invoice Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-[#131b2e] dark:text-white font-sans">
          {/* Header block with Logo and Mission */}
          <div className="flex items-start justify-between border-b border-[#bfc7d2]/30 dark:border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-1 rounded-lg bg-white dark:bg-slate-800 border border-transparent dark:border-slate-700">
                <img
                  src={LOGO_URL}
                  alt="INSU-D logo"
                  className="h-8 w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <span className="text-base font-bold text-[#131b2e] dark:text-white block">INSU-D Systems Inc.</span>
                <span className="text-xs text-[#3f4850] dark:text-slate-400">CDSCO License #DL-2025-44910</span>
              </div>
            </div>

            <div className="text-right font-mono text-xs">
              <span className="font-bold text-[#006194] dark:text-[#38bdf8] block">INVOICE: #{order.id}</span>
              <span className="text-[#3f4850] dark:text-slate-400">{order.orderDate}</span>
            </div>
          </div>

          {/* Delivery & Mission Details Grid */}
          <div className="grid grid-cols-2 gap-4 p-4 rounded-2xl bg-[#f2f3ff] dark:bg-slate-800/80 text-xs border border-[#bfc7d2]/20 dark:border-slate-700">
            <div className="space-y-1">
              <span className="text-[#707881] dark:text-slate-400 uppercase font-mono font-bold text-[10px]">Patient &amp; Landing Zone</span>
              <p className="font-bold text-[#131b2e] dark:text-white">Alex Turner</p>
              <p className="text-[#3f4850] dark:text-slate-300">{order.landingBeacon}</p>
              <p className="font-mono text-[#006194] dark:text-[#38bdf8]">GPS: 40.7128° N, 74.0060° W</p>
            </div>
            <div className="space-y-1">
              <span className="text-[#707881] dark:text-slate-400 uppercase font-mono font-bold text-[10px]">Flight &amp; Telemetry Log</span>
              <p><strong className="text-[#131b2e] dark:text-white">Mission:</strong> {order.flightMission}</p>
              <p><strong className="text-[#131b2e] dark:text-white">Duration:</strong> {order.flightTimeMin} minutes (1-Hour Air Corridor)</p>
              <p><strong className="text-[#059669] dark:text-[#34d399]">Cold-Chain:</strong> {order.tempRecord} (2°C - 8°C Spec Verified)</p>
            </div>
          </div>

          {/* Itemized Table */}
          <div className="border border-[#bfc7d2]/30 dark:border-slate-800 rounded-2xl overflow-hidden">
            <table className="w-full text-xs text-left">
              <thead className="bg-[#eaedff] dark:bg-slate-800 text-[#131b2e] dark:text-white font-semibold border-b border-[#bfc7d2]/30 dark:border-slate-700">
                <tr>
                  <th className="p-3">Medication / Clinical Item</th>
                  <th className="p-3 text-center">Qty</th>
                  <th className="p-3 text-right">Price</th>
                  <th className="p-3 text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#bfc7d2]/20 dark:divide-slate-800">
                {order.items.map((item, idx) => (
                  <tr key={idx} className="hover:bg-[#faf8ff] dark:hover:bg-slate-800/50">
                    <td className="p-3 font-medium">{item.name}</td>
                    <td className="p-3 text-center font-mono">{item.qty}</td>
                    <td className="p-3 text-right font-mono">${item.price.toFixed(2)}</td>
                    <td className="p-3 text-right font-mono font-bold">
                      ${(item.price * item.qty).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Totals */}
          <div className="flex flex-col items-end space-y-1 text-xs font-mono">
            <div className="w-64 flex justify-between text-[#3f4850] dark:text-slate-400">
              <span>Subtotal:</span>
              <span>${order.total.toFixed(2)}</span>
            </div>
            <div className="w-64 flex justify-between text-[#006947] dark:text-[#4edea3] font-bold">
              <span>SOLARIS Drone AirDrop:</span>
              <span>FREE</span>
            </div>
            <div className="w-64 flex justify-between text-[#3f4850] dark:text-slate-400">
              <span>Cold-Chain Telemetry:</span>
              <span>$0.00</span>
            </div>
            <div className="w-64 flex justify-between text-sm font-bold text-[#131b2e] dark:text-white border-t border-[#bfc7d2]/30 dark:border-slate-700 pt-2">
              <span>Grand Total:</span>
              <span className="text-[#006194] dark:text-[#38bdf8]">${order.total.toFixed(2)}</span>
            </div>
          </div>

          {/* Regulatory Verification Stamp */}
          <div className="p-3.5 rounded-xl bg-[#059669]/10 dark:bg-emerald-950/40 border border-[#059669]/20 dark:border-emerald-700 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2 text-[#059669] dark:text-[#34d399]">
              <span className="material-symbols-outlined">verified</span>
              <span>Approved by {order.doctorApproved} • Biometric QR Released</span>
            </div>
            <span className="font-mono text-[10px] text-[#707881] dark:text-slate-400">CDSCO SHA256 VALIDATED</span>
          </div>

          {/* Action buttons */}
          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              onClick={() => {
                window.print();
              }}
              className="px-4 py-2.5 rounded-xl bg-[#006194] dark:bg-[#0284c7] text-white text-xs font-bold hover:bg-[#007bb9] dark:hover:bg-[#0369a1] flex items-center gap-1.5 cursor-pointer shadow-sm"
            >
              <span className="material-symbols-outlined text-base">print</span>
              <span>Print / Download PDF</span>
            </button>
            <button
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-[#eaedff] dark:bg-slate-800 text-[#131b2e] dark:text-slate-200 text-xs font-semibold hover:bg-[#dae2fd] dark:hover:bg-slate-700 cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
