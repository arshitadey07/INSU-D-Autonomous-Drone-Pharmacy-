import React from 'react';

interface HeroBannerProps {
  onEmergencySOS: () => void;
  onExploreCatalog: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  onEmergencySOS,
  onExploreCatalog,
}) => {
  return (
    <div className="relative w-full overflow-hidden bg-gradient-to-r from-[#020617] via-[#006194] to-[#020617] dark:from-[#020617] dark:via-[#0c2340] dark:to-[#020617] text-white py-8 px-4 sm:px-6 lg:px-12 shadow-md">
      {/* Ambient background glow */}
      <div className="absolute -right-20 -bottom-20 w-96 h-96 rounded-full bg-[#38bdf8]/15 blur-3xl pointer-events-none" />
      <div className="absolute -left-20 -top-20 w-80 h-80 rounded-full bg-[#006194]/25 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
        {/* Left Column: Headline and Call to Actions */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-white font-mono text-[11px] font-semibold tracking-wide border border-white/15">
              <span className="w-2 h-2 rounded-full bg-[#6ffbbe] animate-ping" />
              METRO SKY CORRIDOR 04 OPEN
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#c9e6ff]/20 text-[#c9e6ff] font-mono text-[11px] font-semibold border border-[#c9e6ff]/30">
              <span className="material-symbols-outlined text-sm">ac_unit</span>
              2°C - 8°C Active Cryo-Cube
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#ef4444]/30 text-white font-mono text-[11px] font-bold border border-[#ef4444]/40">
              <span className="material-symbols-outlined text-xs">bolt</span>
              60-MIN GUARANTEE
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white max-w-3xl">
            Autonomous 1-Hour Medicine Delivery via SOLARIS Drones
          </h1>

          <p className="text-sm sm:text-base text-[#dae2fd]/90 max-w-2xl leading-relaxed">
            Direct-to-balcony and rooftop certified dispatch. Life-saving insulins, emergency epinephrine, and vital prescriptions transported under active cryogenic telemetry within 60 minutes.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={onEmergencySOS}
              className="px-5 py-3 rounded-xl bg-[#ef4444] hover:bg-[#dc2626] text-white text-sm font-bold flex items-center gap-2 shadow-lg hover:shadow-red-500/25 transition-all active:scale-95 cursor-pointer"
            >
              <span className="material-symbols-outlined text-xl">e911_emergency</span>
              <span>Need Emergency Meds? Rapid Drone SOS</span>
            </button>

            <button
              onClick={onExploreCatalog}
              className="px-5 py-3 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-sm text-white text-sm font-semibold flex items-center gap-2 transition-all cursor-pointer border border-white/20"
            >
              <span className="material-symbols-outlined text-xl">inventory_2</span>
              <span>Explore Clinical Catalog</span>
            </button>
          </div>
        </div>

        {/* Right Column: Live Flight Hub Telemetry Pill */}
        <div className="lg:col-span-4 bg-white/10 dark:bg-slate-900/60 backdrop-blur-xl p-5 rounded-2xl shadow-xl space-y-3.5 border border-white/15 dark:border-slate-700/60">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-wider text-[#38bdf8] font-bold flex items-center gap-1.5">
              <span className="material-symbols-outlined text-sm">flight</span> SKYHUB #02 LIVE STATUS
            </span>
            <span className="font-mono text-xs text-[#6ffbbe] bg-[#006947]/60 px-2 py-0.5 rounded font-semibold border border-[#6ffbbe]/30">
              99.8% On-Time
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 font-mono">
            <div className="p-3 rounded-xl bg-[#020617]/70 border border-white/10">
              <span className="block text-[10px] text-[#d2d9f4] uppercase font-semibold">Active Hexacopters</span>
              <span className="text-xl font-bold text-white tracking-tight">18 In-Air</span>
            </div>
            <div className="p-3 rounded-xl bg-[#020617]/70 border border-white/10">
              <span className="block text-[10px] text-[#d2d9f4] uppercase font-semibold">Cryo Integrity</span>
              <span className="text-xl font-bold text-[#059669] dark:text-[#34d399] tracking-tight">4.1°C Mean</span>
            </div>
          </div>

          <p className="text-xs text-[#dae2fd]/85 flex items-center gap-1.5">
            <span className="material-symbols-outlined text-sm text-[#6ffbbe]">verified</span>
            FAA Part 135 &amp; CDSCO Certified Autonomous Flight Corridor.
          </p>
        </div>
      </div>
    </div>
  );
};
