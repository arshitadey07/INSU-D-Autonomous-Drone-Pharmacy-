import React from 'react';
import { Prescription } from '../data/mockData';

interface RxWalletViewProps {
  prescriptions: Prescription[];
  onOpenUpload: () => void;
  onQuickRefill: (medName: string) => void;
  onEmergencySOS: (medName: string) => void;
}

export const RxWalletView: React.FC<RxWalletViewProps> = ({
  prescriptions,
  onOpenUpload,
  onQuickRefill,
  onEmergencySOS,
}) => {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-8 space-y-6">
      {/* Top Header Card */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#ffffff] dark:bg-[#0f172a] p-6 rounded-3xl shadow-sm border border-[#bfc7d2]/30 dark:border-slate-800 transition-colors">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold text-[#131b2e] dark:text-white tracking-tight">
            Digital Rx Wallet &amp; Doctor Approvals
          </h2>
          <p className="text-xs text-[#3f4850] dark:text-slate-400">
            256-bit HIPAA-compliant prescription repository. Fast-tracks your 1-hour drone dispatch without pharmacy delays.
          </p>
        </div>

        <button
          onClick={onOpenUpload}
          className="px-5 py-2.5 rounded-xl bg-[#006194] dark:bg-[#0284c7] hover:bg-[#007bb9] dark:hover:bg-[#0369a1] text-white text-xs font-bold flex items-center gap-2 shadow-sm transition-transform active:scale-95 cursor-pointer shrink-0"
        >
          <span className="material-symbols-outlined text-lg">upload_file</span>
          <span>Upload New Prescription</span>
        </button>
      </div>

      {/* Grid of Active Prescriptions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
        {prescriptions.map((rx) => (
          <div
            key={rx.id}
            className="p-5 rounded-2xl bg-[#ffffff] dark:bg-[#0f172a] shadow-sm border border-[#bfc7d2]/30 dark:border-slate-800 space-y-4 flex flex-col justify-between transition-colors"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <span
                    className={`px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold flex items-center gap-1 w-max ${
                      rx.isSOS
                        ? 'bg-[#ef4444]/10 dark:bg-rose-950/60 text-[#ef4444] dark:text-rose-300'
                        : 'bg-[#059669]/10 dark:bg-emerald-950/60 text-[#059669] dark:text-[#34d399]'
                    }`}
                  >
                    <span className="material-symbols-outlined text-xs">
                      {rx.isSOS ? 'emergency' : 'verified'}
                    </span>
                    {rx.isSOS ? 'Active Emergency Protocol' : 'CDSCO / FDA Verified'}
                  </span>
                  <h4 className="text-base font-bold text-[#131b2e] dark:text-white">{rx.medication}</h4>
                  <span className="text-xs text-[#3f4850] dark:text-slate-400 block">{rx.doctorName} • {rx.doctorReg}</span>
                </div>

                <span
                  className={`material-symbols-outlined text-2xl ${
                    rx.isSOS ? 'text-[#ef4444]' : 'text-[#006947] dark:text-[#4edea3]'
                  }`}
                >
                  {rx.isSOS ? 'e911_emergency' : 'medical_information'}
                </span>
              </div>

              {/* Patient and Refill Specs */}
              <div className="space-y-2 text-xs p-3 rounded-xl bg-[#f2f3ff] dark:bg-slate-800/80 text-[#131b2e] dark:text-slate-200 border border-[#bfc7d2]/20 dark:border-slate-700">
                <div className="flex justify-between">
                  <span className="text-[#3f4850] dark:text-slate-400">Patient:</span>
                  <strong>{rx.patientName}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#3f4850] dark:text-slate-400">Valid Through:</span>
                  <span>{rx.validThrough}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#3f4850] dark:text-slate-400">Refills Remaining:</span>
                  <span className="text-[#006194] dark:text-[#38bdf8] font-bold font-mono">
                    {rx.refillsRemaining} Refills
                  </span>
                </div>
                <div className="flex justify-between pt-1 border-t border-[#bfc7d2]/20 dark:border-slate-700">
                  <span className="text-[#3f4850] dark:text-slate-400">Direct Vault Ref:</span>
                  <span className="font-mono text-[#707881] dark:text-slate-400">{rx.id}</span>
                </div>
              </div>

              <p className="text-xs text-[#3f4850] dark:text-slate-400 italic">&ldquo;{rx.notes}&rdquo;</p>
            </div>

            {/* Action button */}
            {rx.isSOS ? (
              <button
                onClick={() => onEmergencySOS(rx.medication)}
                className="w-full py-2.5 rounded-xl bg-[#ef4444] text-white text-xs font-bold hover:bg-[#dc2626] transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
              >
                <span className="material-symbols-outlined text-base">bolt</span>
                <span>Deploy Emergency Drone SOS</span>
              </button>
            ) : (
              <button
                onClick={() => onQuickRefill(rx.medication)}
                className="w-full py-2.5 rounded-xl bg-[#cce5ff] dark:bg-sky-950 text-[#001d31] dark:text-sky-200 text-xs font-bold hover:bg-[#c9e6ff] dark:hover:bg-sky-900 transition-colors flex items-center justify-center gap-1.5 border border-transparent dark:border-sky-800 cursor-pointer"
              >
                <span className="material-symbols-outlined text-base text-[#006194] dark:text-[#38bdf8]">flight_takeoff</span>
                <span>Instant 1-Hour Refill Dispatch</span>
              </button>
            )}
          </div>
        ))}

        {/* Upload Prescription Action Tile */}
        <div
          onClick={onOpenUpload}
          className="p-6 rounded-2xl bg-[#ffffff] dark:bg-[#0f172a] border-2 border-dashed border-[#bfc7d2] dark:border-slate-700 hover:border-[#006194] dark:hover:border-[#38bdf8] hover:bg-[#f2f3ff] dark:hover:bg-slate-800/60 transition-all flex flex-col items-center justify-center text-center space-y-3 cursor-pointer shadow-xs min-h-[260px]"
        >
          <div className="w-14 h-14 rounded-2xl bg-[#eaedff] dark:bg-slate-800 flex items-center justify-center text-[#006194] dark:text-[#38bdf8]">
            <span className="material-symbols-outlined text-3xl">add_photo_alternate</span>
          </div>

          <div className="space-y-1">
            <h4 className="text-sm font-bold text-[#131b2e] dark:text-white">Upload Doctor&apos;s Prescription</h4>
            <p className="text-xs text-[#3f4850] dark:text-slate-400 max-w-xs">
              Upload PDF, camera photo, or hospital note. INSU-D AI validates doctor registration in under 20 seconds.
            </p>
          </div>

          <span className="font-mono text-[10px] text-[#006194] dark:text-[#38bdf8] uppercase font-bold bg-[#eaedff] dark:bg-slate-800 px-3 py-1 rounded-full border border-transparent dark:border-slate-700">
            Supported: PDF, JPG, PNG
          </span>
        </div>
      </div>
    </div>
  );
};
