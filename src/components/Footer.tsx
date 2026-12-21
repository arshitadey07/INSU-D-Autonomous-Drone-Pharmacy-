import React from 'react';
import { LOGO_URL } from '../data/mockData';

interface FooterProps {
  onTrackOrder: () => void;
  onEmergencyClick: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onTrackOrder,
  onEmergencyClick,
}) => {
  return (
    <footer className="w-full bg-[#f2f3ff] dark:bg-[#0b1120] text-[#131b2e] dark:text-white mt-20 border-t border-[#bfc7d2]/30 dark:border-slate-800 shadow-[0_-1px_8px_rgba(0,0,0,0.02)] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-10 border-b border-[#bfc7d2]/20 dark:border-slate-800">
          {/* Brand & Mission Statement (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-1 rounded-lg bg-white dark:bg-slate-800 border border-transparent dark:border-slate-700">
                <img
                  src={LOGO_URL}
                  alt="INSU-D Medical Drone Logo"
                  className="h-7 w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="text-lg font-bold tracking-tight text-[#131b2e] dark:text-white">
                INSU-D Autonomous
              </span>
            </div>

            <p className="text-xs text-[#3f4850] dark:text-slate-400 max-w-sm leading-relaxed">
              Aerospace-grade medical dispatch logistics. Delivering life-critical cold-chain insulin, emergency trauma essentials, and verified prescription medications within 1 hour.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1 font-mono text-[11px]">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#eaedff] dark:bg-slate-800 text-[#006194] dark:text-[#38bdf8] font-medium border border-[#bfc7d2]/30 dark:border-slate-700">
                <span className="material-symbols-outlined text-xs">flight_takeoff</span>
                SOLARIS-V4 Drones
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#eaedff] dark:bg-slate-800 text-[#006947] dark:text-[#4edea3] font-medium border border-[#bfc7d2]/30 dark:border-slate-700">
                <span className="material-symbols-outlined text-xs">thermostat</span>
                Cold-Chain Active
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#eaedff] dark:bg-slate-800 text-[#3f4850] dark:text-slate-400 font-medium border border-[#bfc7d2]/30 dark:border-slate-700">
                <span className="material-symbols-outlined text-xs">security</span>
                256-bit Encrypted Rx
              </span>
            </div>
          </div>

          {/* Aerial Fleet Links */}
          <div className="space-y-3 text-xs">
            <h4 className="font-bold text-[#131b2e] dark:text-white uppercase tracking-wider font-mono">
              SOLARIS Aerial Fleet
            </h4>
            <ul className="space-y-2 text-[#3f4850] dark:text-slate-400">
              <li className="hover:text-[#006194] dark:hover:text-[#38bdf8] cursor-pointer">Hub Network &amp; Sky Corridors</li>
              <li className="hover:text-[#006194] dark:hover:text-[#38bdf8] cursor-pointer">Autonomous Landing Protocol</li>
              <li className="hover:text-[#006194] dark:hover:text-[#38bdf8] cursor-pointer">Weather &amp; Thermal Telemetry</li>
              <li className="hover:text-[#006194] dark:hover:text-[#38bdf8] cursor-pointer">Safety &amp; Parachute Redundancy</li>
              <li className="hover:text-[#006194] dark:hover:text-[#38bdf8] cursor-pointer">Corridor Map &amp; Coverage Areas</li>
            </ul>
          </div>

          {/* Clinical & Regulatory */}
          <div className="space-y-3 text-xs">
            <h4 className="font-bold text-[#131b2e] dark:text-white uppercase tracking-wider font-mono">
              Clinical &amp; Regulatory
            </h4>
            <ul className="space-y-2 text-[#3f4850] dark:text-slate-400">
              <li className="hover:text-[#006194] dark:hover:text-[#38bdf8] cursor-pointer">CDSCO Compliance Vault</li>
              <li className="hover:text-[#006194] dark:hover:text-[#38bdf8] cursor-pointer">FDA cGMP Cold-Chain Protocols</li>
              <li className="hover:text-[#006194] dark:hover:text-[#38bdf8] cursor-pointer">Pharmacist Verification Hub</li>
              <li className="hover:text-[#006194] dark:hover:text-[#38bdf8] cursor-pointer">Controlled Substances Policy</li>
              <li className="hover:text-[#006194] dark:hover:text-[#38bdf8] cursor-pointer">Disposal &amp; Syringe Protocols</li>
            </ul>
          </div>

          {/* Emergency & 24/7 Support */}
          <div className="space-y-3 text-xs">
            <h4 className="font-bold text-[#131b2e] dark:text-white uppercase tracking-wider font-mono">
              Emergency &amp; Support
            </h4>

            <div
              onClick={onEmergencyClick}
              className="p-3.5 rounded-2xl bg-[#ffdad6]/50 dark:bg-rose-950/40 border border-[#ef4444]/30 dark:border-rose-800 space-y-1.5 cursor-pointer hover:bg-[#ffdad6]/70 dark:hover:bg-rose-950/60 transition-colors"
            >
              <div className="font-mono text-[10px] text-[#ba1a1a] dark:text-rose-300 font-bold flex items-center gap-1">
                <span className="material-symbols-outlined text-sm">emergency</span>
                24/7 RAPID DISPATCH
              </div>
              <div className="font-mono text-sm font-bold text-[#131b2e] dark:text-white">1-800-INSU-DRONE</div>
              <p className="text-[11px] text-[#3f4850] dark:text-slate-300">
                Priority automated escalation for diabetic ketoacidosis and anaphylaxis.
              </p>
            </div>

            <ul className="space-y-2 text-[#3f4850] dark:text-slate-400 pt-1">
              <li onClick={onTrackOrder} className="hover:text-[#006194] dark:hover:text-[#38bdf8] cursor-pointer">
                Track Active Order
              </li>
              <li className="hover:text-[#006194] dark:hover:text-[#38bdf8] cursor-pointer">Report Flight Anomaly</li>
              <li className="hover:text-[#006194] dark:hover:text-[#38bdf8] cursor-pointer">Contact Duty Pharmacist</li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#707881] dark:text-slate-400">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-mono font-bold text-[#131b2e] dark:text-white">INSU-D LOGISTICS SYSTEMS</span>
            <span>•</span>
            <span>&copy; 2026 SOLARIS Flight &amp; Pharmaceutical Systems Inc.</span>
          </div>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <a href="#terms" className="hover:text-[#131b2e] dark:hover:text-white transition-colors">
              Terms of Clinical Delivery
            </a>
            <a href="#safety" className="hover:text-[#131b2e] dark:hover:text-white transition-colors">
              Airway Safety Notice
            </a>
            <a href="#hipaa" className="hover:text-[#131b2e] dark:hover:text-white transition-colors">
              Patient Privacy (HIPAA)
            </a>
            <a href="#incident" className="hover:text-[#131b2e] dark:hover:text-white transition-colors">
              Clinical Incident Desk
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
