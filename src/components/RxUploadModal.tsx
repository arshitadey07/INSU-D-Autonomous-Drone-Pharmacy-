import React, { useState } from 'react';
import { Prescription } from '../data/mockData';

interface RxUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddPrescription: (rx: Prescription) => void;
  onToast: (msg: string) => void;
}

export const RxUploadModal: React.FC<RxUploadModalProps> = ({
  isOpen,
  onClose,
  onAddPrescription,
  onToast,
}) => {
  const [isScanning, setIsScanning] = useState(false);
  const [scanStep, setScanStep] = useState('');

  if (!isOpen) return null;

  const handleSimulateScan = () => {
    setIsScanning(true);
    setScanStep('Running Optical Character Recognition (OCR)...');

    setTimeout(() => {
      setScanStep('Verifying Doctor Medical Council Reg (GMC #7284910)...');
    }, 800);

    setTimeout(() => {
      setScanStep('Cryptographic CDSCO Signatures Verified!');
      const newRx: Prescription = {
        id: `RX-${Math.floor(100000 + Math.random() * 900000)}`,
        patientName: 'Alex Turner',
        medication: 'Metformin Hydrochloride 500mg Extended Release',
        doctorName: 'Dr. Sarah Jenkins, MD',
        doctorReg: 'GMC #7284910',
        clinic: 'Metro Endocrinology & Diabetes Institute',
        validThrough: 'Oct 30, 2026',
        refillsRemaining: 6,
        isSOS: false,
        notes: 'Take 1 tablet daily with evening dinner.'
      };
      onAddPrescription(newRx);
      setIsScanning(false);
      onClose();
      onToast('Prescription verified and added to your Digital Rx Wallet!');
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#020617]/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-[#ffffff] dark:bg-[#0f172a] rounded-3xl shadow-2xl p-6 space-y-5 border border-[#bfc7d2]/30 dark:border-slate-800 animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between border-b border-[#bfc7d2]/20 dark:border-slate-800 pb-4">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#006194] dark:text-[#38bdf8] text-xl">upload_file</span>
            <h3 className="text-lg font-bold text-[#131b2e] dark:text-white">Upload Prescription (Rx)</h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#eaedff] dark:bg-slate-800 hover:bg-[#dae2fd] dark:hover:bg-slate-700 flex items-center justify-center text-[#131b2e] dark:text-white transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-lg">close</span>
          </button>
        </div>

        {/* Upload Dropzone Container */}
        <div
          onClick={!isScanning ? handleSimulateScan : undefined}
          className={`p-8 rounded-2xl border-2 border-dashed ${
            isScanning
              ? 'bg-[#f2f3ff] dark:bg-slate-800/80 border-[#006194] dark:border-[#38bdf8]'
              : 'border-[#bfc7d2] dark:border-slate-700 hover:border-[#006194] dark:hover:border-[#38bdf8] bg-[#faf8ff] dark:bg-slate-900/60 hover:bg-[#f2f3ff] dark:hover:bg-slate-800/60 cursor-pointer'
          } text-center space-y-4 transition-all`}
        >
          <span
            className={`material-symbols-outlined text-5xl text-[#006194] dark:text-[#38bdf8] ${
              isScanning ? 'animate-spin' : 'animate-bounce'
            }`}
          >
            {isScanning ? 'sync' : 'cloud_upload'}
          </span>

          <div>
            <span className="text-sm font-bold text-[#131b2e] dark:text-white block">
              {isScanning ? 'Scanning Prescription...' : "Click to select Doctor's Note or Rx photo"}
            </span>
            <span className="text-xs text-[#3f4850] dark:text-slate-400 mt-1 block">
              Simulates instant AI optical character extraction &amp; CDSCO cryptographic verification
            </span>
          </div>

          {isScanning && (
            <div className="space-y-2 pt-2">
              <div className="w-full h-2 bg-[#eaedff] dark:bg-slate-800 rounded-full overflow-hidden">
                <div className="w-full h-full bg-[#006194] dark:bg-[#38bdf8] animate-pulse" />
              </div>
              <span className="font-mono text-xs text-[#006194] dark:text-[#38bdf8] font-bold block">
                {scanStep}
              </span>
            </div>
          )}
        </div>

        {/* Guidelines */}
        <div className="p-3.5 rounded-xl bg-[#f2f3ff] dark:bg-slate-800/80 text-[#3f4850] dark:text-slate-300 text-xs space-y-1.5 border border-[#bfc7d2]/20 dark:border-slate-700">
          <span className="font-bold text-[#131b2e] dark:text-white block">Prescription Guidelines:</span>
          <p>• Must clearly display Doctor&apos;s Full Name &amp; Medical Registration Number.</p>
          <p>• Shows patient name, itemized dosage strength, and clinical frequency.</p>
          <p>• Digital signatures are verified in real time against national health registries.</p>
        </div>
      </div>
    </div>
  );
};
