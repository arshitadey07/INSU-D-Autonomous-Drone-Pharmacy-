import React, { useState, useEffect } from 'react';

interface DroneRadarViewProps {
  onBackToStore: () => void;
  onOpenInvoice: () => void;
  onToast: (msg: string) => void;
}

export const DroneRadarView: React.FC<DroneRadarViewProps> = ({
  onBackToStore,
  onOpenInvoice,
  onToast,
}) => {
  const [progress, setProgress] = useState(48);
  const [isArrived, setIsArrived] = useState(false);
  const [isDelivered, setIsDelivered] = useState(false);
  const [otpInput, setOtpInput] = useState('');
  const [otpError, setOtpError] = useState(false);
  const [temperature, setTemperature] = useState(4.2);
  const [speed, setSpeed] = useState(62.4);
  const [altitude, setAltitude] = useState(84.8);

  // Periodic simulated telemetry jitter
  useEffect(() => {
    if (isDelivered) return;

    const interval = setInterval(() => {
      // Advance flight progress slowly
      setProgress((prev) => {
        if (prev >= 96) {
          setIsArrived(true);
          return 96;
        }
        return prev + 0.4;
      });

      // Micro-jitter temperature around 4.1 - 4.3°C
      setTemperature(Number((4.1 + Math.random() * 0.2).toFixed(1)));
      // Micro-jitter speed and altitude
      setSpeed(Number((61.5 + Math.random() * 2).toFixed(1)));
      setAltitude(Number((84.0 + Math.random() * 1.5).toFixed(1)));
    }, 1500);

    return () => clearInterval(interval);
  }, [isDelivered]);

  // Calculated minutes and seconds based on ~55 min flight mission
  const remainingSeconds = Math.max(0, Math.floor((100 - progress) * 33));
  const etaMins = Math.floor(remainingSeconds / 60);
  const etaSecs = remainingSeconds % 60;

  const handleFastForward = () => {
    setProgress(96);
    setIsArrived(true);
    onToast('Fast-forwarded: SOLARIS-07 arrived at Balcony SkyPad!');
  };

  const handleAutofillPin = () => {
    setOtpInput('842915');
    setOtpError(false);
  };

  const handleVerifyOtp = () => {
    if (otpInput.trim() === '842915') {
      setIsDelivered(true);
      setOtpError(false);
      onToast('Biometric Handover Approved! Cargo winch safely released.');
    } else {
      setOtpError(true);
      onToast('Invalid PIN. Use 842915 to verify delivery.');
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-8 space-y-6">
      {/* Top Header Card */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#ffffff] dark:bg-[#0f172a] p-6 rounded-3xl shadow-sm border border-[#bfc7d2]/30 dark:border-slate-800 transition-colors">
        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-0.5 rounded-full bg-[#cce5ff] dark:bg-sky-950 text-[#001d31] dark:text-sky-200 font-mono text-[11px] font-bold border border-transparent dark:border-sky-800/60">
              FLIGHT MISSION: SOL-8842-DK
            </span>
            <span
              className={`px-2.5 py-0.5 rounded-full font-mono text-[11px] font-bold flex items-center gap-1.5 ${
                isDelivered
                  ? 'bg-[#059669]/10 text-[#059669] dark:text-[#34d399]'
                  : isArrived
                  ? 'bg-[#ef4444]/10 text-[#ef4444]'
                  : 'bg-[#6ffbbe]/30 text-[#006947] dark:text-[#4edea3]'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  isDelivered
                    ? 'bg-[#059669]'
                    : isArrived
                    ? 'bg-[#ef4444] animate-ping'
                    : 'bg-[#006947] animate-pulse'
                }`}
              />
              {isDelivered
                ? 'DELIVERED & VERIFIED'
                : isArrived
                ? 'HOVERING AT BEACON (2.1M)'
                : 'IN-FLIGHT EN ROUTE'}
            </span>
          </div>

          <h2 className="text-2xl font-bold text-[#131b2e] dark:text-white tracking-tight">
            SOLARIS-07 Autonomous Flight Radar
          </h2>
          <p className="text-xs text-[#3f4850] dark:text-slate-400">
            Real-time GPS coordinate telemetry, continuous cold-cube core monitoring, and aerodynamic vector paths.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {!isArrived && !isDelivered && (
            <button
              onClick={handleFastForward}
              className="px-4 py-2.5 rounded-xl bg-[#39b8fd] dark:bg-[#0284c7] text-[#001e2f] dark:text-white hover:bg-[#89ceff] dark:hover:bg-[#0369a1] transition-colors text-xs font-bold flex items-center gap-2 shadow-sm cursor-pointer"
            >
              <span className="material-symbols-outlined text-lg">fast_forward</span>
              <span>Fast-Forward to Arrival</span>
            </button>
          )}

          <button
            onClick={onBackToStore}
            className="px-4 py-2.5 rounded-xl bg-[#eaedff] dark:bg-slate-800 text-[#131b2e] dark:text-slate-200 hover:bg-[#dae2fd] dark:hover:bg-slate-700 transition-colors text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <span className="material-symbols-outlined text-base">arrow_back</span>
            <span>Back to Store</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Radar Map (8 cols) + Telemetry / Handover (4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Interactive Flight Radar Canvas (8 cols) */}
        <div className="lg:col-span-8 bg-[#020617] rounded-3xl p-6 relative overflow-hidden shadow-xl min-h-[480px] flex flex-col justify-between text-white border border-[#38bdf8]/30">
          {/* Background Radar Grid Pattern */}
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="radarGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#38BDF8" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#radarGrid)" />
              <circle cx="50%" cy="50%" r="90" fill="none" stroke="#38BDF8" strokeWidth="1" strokeDasharray="4 4" />
              <circle cx="50%" cy="50%" r="180" fill="none" stroke="#38BDF8" strokeWidth="1" strokeDasharray="4 4" />
              <circle cx="50%" cy="50%" r="270" fill="none" stroke="#38BDF8" strokeWidth="1" />
            </svg>
          </div>

          {/* Radar Sweeper Overlay */}
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
            <div className="w-[480px] h-[480px] rounded-full bg-gradient-to-tr from-[#38bdf8]/20 to-transparent animate-spin [animation-duration:6s]" />
          </div>

          {/* Flight Top HUD */}
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#38bdf8]/20 border border-[#38bdf8]/30 flex items-center justify-center text-[#38bdf8]">
                <span className="material-symbols-outlined text-2xl">flight_takeoff</span>
              </div>
              <div>
                <span className="block font-mono text-[10px] text-[#dae2fd] uppercase font-bold">
                  Origination: SkyHub Metro Central
                </span>
                <span className="text-sm font-bold text-white">
                  Destination: Alex T. Balcony SkyPad (#402)
                </span>
              </div>
            </div>

            <div className="text-right">
              <span className="font-mono text-[10px] text-[#dae2fd] uppercase font-bold block">
                Calculated ETA
              </span>
              <span className="text-2xl font-extrabold text-[#38bdf8] font-mono">
                {isDelivered
                  ? 'COMPLETED'
                  : isArrived
                  ? '00:00 (ARRIVED)'
                  : `${etaMins}:${etaSecs < 10 ? '0' : ''}${etaSecs} min`}
              </span>
            </div>
          </div>

          {/* Flight Corridor Track Simulation */}
          <div className="relative z-10 my-10 w-full h-44 flex items-center justify-between px-4 sm:px-8">
            {/* SkyHub Origination Node */}
            <div className="flex flex-col items-center gap-2 shrink-0">
              <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-white border border-white/20 shadow-md">
                <span className="material-symbols-outlined text-2xl">apartment</span>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#dae2fd] font-semibold">
                SkyHub Core
              </span>
              <span className="font-mono text-xs text-[#059669] font-bold">Takeoff: 10:42</span>
            </div>

            {/* Connecting Flight Corridor Path */}
            <div className="flex-1 relative mx-4 sm:mx-8 h-12 flex items-center">
              {/* Path baseline track */}
              <div className="w-full h-1.5 bg-white/20 rounded-full" />

              {/* Progress Line */}
              <div
                className="absolute left-0 top-[21px] h-1.5 bg-gradient-to-r from-[#006194] to-[#38bdf8] rounded-full transition-all duration-700"
                style={{ width: `${progress}%` }}
              />

              {/* Animated Drone Marker on Track */}
              <div
                className="absolute top-1 transform -translate-x-1/2 transition-all duration-700"
                style={{ left: `${progress}%` }}
              >
                <div className="relative flex flex-col items-center">
                  <span className="absolute -top-7 px-2 py-0.5 rounded bg-[#38bdf8] text-[#020617] font-mono text-[10px] font-bold whitespace-nowrap shadow-md">
                    SOLARIS-07 • {speed} km/h
                  </span>
                  <div className="w-10 h-10 rounded-full bg-[#38bdf8]/30 flex items-center justify-center animate-ping" />
                  <div className="absolute inset-0 w-10 h-10 rounded-full bg-[#38bdf8] text-[#020617] flex items-center justify-center shadow-lg">
                    <span className="material-symbols-outlined text-xl">toys_fan</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Balcony Landing Beacon Node */}
            <div className="flex flex-col items-center gap-2 shrink-0">
              <div
                className={`w-12 h-12 rounded-2xl backdrop-blur-md flex items-center justify-center shadow-md border ${
                  isArrived
                    ? 'bg-[#059669]/30 text-[#6ffbbe] border-[#6ffbbe]'
                    : 'bg-white/10 text-[#38bdf8] border-white/20'
                }`}
              >
                <span className="material-symbols-outlined text-2xl">home_pin</span>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#dae2fd] font-semibold">
                Landing Beacon
              </span>
              <span className="font-mono text-xs text-[#c9e6ff] font-bold">Pad #402</span>
            </div>
          </div>

          {/* Live Vector HUD Strip */}
          <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15">
            <div className="space-y-0.5">
              <span className="font-mono text-[10px] uppercase text-[#dae2fd] block font-semibold">
                Ground Velocity
              </span>
              <span className="text-base font-bold text-white font-mono">{speed} km/h</span>
            </div>
            <div className="space-y-0.5">
              <span className="font-mono text-[10px] uppercase text-[#dae2fd] block font-semibold">
                Altitude (AGL)
              </span>
              <span className="text-base font-bold text-white font-mono">{altitude} m</span>
            </div>
            <div className="space-y-0.5">
              <span className="font-mono text-[10px] uppercase text-[#dae2fd] block font-semibold">
                Wind Vector
              </span>
              <span className="text-base font-bold text-white font-mono">8.1 km/h NW</span>
            </div>
            <div className="space-y-0.5">
              <span className="font-mono text-[10px] uppercase text-[#dae2fd] block font-semibold">
                Battery Reserve
              </span>
              <span className="text-base font-bold text-[#059669] font-mono">93% Li-S</span>
            </div>
          </div>
        </div>

        {/* Right Column: Thermal Monitor + Secure Handover Card (4 cols) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* Live Cryo-Cube Thermal Monitor Card */}
          <div className="p-6 rounded-3xl bg-[#ffffff] dark:bg-[#0f172a] shadow-sm border border-[#bfc7d2]/30 dark:border-slate-800 space-y-4 transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#006194] dark:text-[#38bdf8] text-2xl">ac_unit</span>
                <div>
                  <h4 className="text-base font-bold text-[#131b2e] dark:text-white">Cryo-Cube Core</h4>
                  <span className="font-mono text-[11px] text-[#3f4850] dark:text-slate-400">Active Vacuum Sealed</span>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded bg-[#6ffbbe]/40 text-[#006947] dark:text-[#4edea3] font-mono text-xs font-bold border border-[#006947]/30">
                STABLE
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-[#f2f3ff] dark:bg-slate-800/80 flex items-center justify-between border border-[#bfc7d2]/30 dark:border-slate-700">
              <div>
                <span className="font-mono text-[10px] uppercase text-[#3f4850] dark:text-slate-400 block font-bold">
                  Internal Payload Temp
                </span>
                <span className="text-3xl font-extrabold text-[#006194] dark:text-[#38bdf8] font-mono">
                  {temperature}°C
                </span>
              </div>
              <div className="text-right">
                <span className="font-mono text-xs text-[#006947] dark:text-[#4edea3] font-bold block">SPEC: 2°C - 8°C</span>
                <span className="font-mono text-xs text-[#707881] dark:text-slate-400">Variance: ±0.1°C</span>
              </div>
            </div>

            {/* Micro Temperature Range Bar */}
            <div className="space-y-1.5">
              <div className="w-full h-2.5 rounded-full bg-[#eaedff] dark:bg-slate-800 flex overflow-hidden border border-[#bfc7d2]/30 dark:border-slate-700">
                <div className="w-1/4 bg-[#006194]/20" title="Frost danger" />
                <div className="w-1/2 bg-[#059669] rounded-full" title="Optimal range 2-8°C" />
                <div className="w-1/4 bg-[#ef4444]/30" title="Spoil alert" />
              </div>
              <div className="flex justify-between font-mono text-[10px] text-[#3f4850] dark:text-slate-400">
                <span>0°C (Frost)</span>
                <span className="text-[#059669] dark:text-[#34d399] font-bold">{temperature}°C (Optimal)</span>
                <span>10°C (Spoil Alert)</span>
              </div>
            </div>
          </div>

          {/* Secure Handover Release Card */}
          <div className="p-6 rounded-3xl bg-[#ffffff] dark:bg-[#0f172a] shadow-md border border-[#bfc7d2]/30 dark:border-slate-800 space-y-4 transition-colors">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#006194] dark:text-[#38bdf8] text-xl">pin</span>
              <h4 className="text-base font-bold text-[#131b2e] dark:text-white">Secure Handover Release</h4>
            </div>

            {/* State A: Pre-Arrival */}
            {!isArrived && !isDelivered && (
              <div className="p-4 rounded-2xl bg-[#f2f3ff] dark:bg-slate-800/70 space-y-2 border border-[#bfc7d2]/30 dark:border-slate-700">
                <div className="flex items-center gap-2 text-[#131b2e] dark:text-slate-200">
                  <span className="material-symbols-outlined text-[#006194] dark:text-[#38bdf8] animate-pulse">lock_clock</span>
                  <span className="text-xs font-semibold">Vault Locked in Flight</span>
                </div>
                <p className="text-xs text-[#3f4850] dark:text-slate-400 leading-relaxed">
                  Your 6-digit delivery release PIN will verify the payload drop once SOLARIS-07 hovers over your landing coordinates within the 1-hour corridor window.
                </p>
                <div className="pt-2">
                  <button
                    onClick={handleFastForward}
                    className="w-full py-2.5 rounded-xl bg-[#006194] dark:bg-[#0284c7] text-white text-xs font-bold hover:bg-[#007bb9] dark:hover:bg-[#0369a1] transition-colors cursor-pointer"
                  >
                    Simulate Drone Arrival Now
                  </button>
                </div>
              </div>
            )}

            {/* State B: Hovering Over Beacon & PIN verification */}
            {isArrived && !isDelivered && (
              <div className="p-4 rounded-2xl bg-[#c9e6ff]/20 dark:bg-sky-950/40 border border-[#006194]/30 dark:border-sky-700 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#131b2e] dark:text-white flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[#059669] dark:text-[#34d399] text-base">check_circle</span>
                    Drone Over Balcony Pad
                  </span>
                  <span className="font-mono text-[10px] text-[#006194] dark:text-sky-200 bg-white dark:bg-slate-800 px-2 py-0.5 rounded shadow-xs font-bold">
                    Hovering: 2.1m
                  </span>
                </div>

                <p className="text-xs text-[#3f4850] dark:text-slate-300">
                  SOLARIS-07 tether winch is ready. Enter your secure authorization PIN:
                </p>

                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    maxLength={6}
                    value={otpInput}
                    onChange={(e) => {
                      setOtpInput(e.target.value);
                      setOtpError(false);
                    }}
                    placeholder="842915"
                    className={`w-full text-center tracking-widest font-mono text-xl py-2 px-3 rounded-xl bg-[#ffffff] dark:bg-slate-800 font-bold text-[#131b2e] dark:text-white focus:outline-none border ${
                      otpError ? 'border-[#ef4444] ring-2 ring-red-400' : 'border-[#bfc7d2]/40 dark:border-slate-700 focus:ring-2 focus:ring-[#006194] dark:focus:ring-[#38bdf8]'
                    }`}
                  />
                  <button
                    onClick={handleAutofillPin}
                    className="px-3 py-2.5 rounded-xl bg-[#eaedff] dark:bg-slate-700 hover:bg-[#dae2fd] dark:hover:bg-slate-600 text-[#006194] dark:text-[#38bdf8] font-mono text-xs font-bold whitespace-nowrap cursor-pointer"
                  >
                    Autofill PIN
                  </button>
                </div>

                {otpError && (
                  <span className="text-xs text-[#ef4444] font-semibold block">
                    Incorrect code. Use autofill 842915.
                  </span>
                )}

                <button
                  onClick={handleVerifyOtp}
                  className="w-full py-3 rounded-xl bg-[#006947] hover:bg-[#00855b] dark:bg-[#059669] dark:hover:bg-[#047857] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md transition-transform active:scale-95 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-base">lock_open</span>
                  <span>VERIFY OTP &amp; RELEASE CARGO</span>
                </button>
              </div>
            )}

            {/* State C: Delivery Complete */}
            {isDelivered && (
              <div className="p-4 rounded-2xl bg-[#059669]/10 dark:bg-emerald-950/40 border border-[#059669]/30 dark:border-emerald-700/60 space-y-3">
                <div className="flex items-center gap-2 text-[#059669] dark:text-[#34d399]">
                  <span className="material-symbols-outlined text-2xl">verified</span>
                  <span className="text-sm font-bold">Delivery Successful!</span>
                </div>

                <p className="text-xs text-[#3f4850] dark:text-slate-300 leading-relaxed">
                  Tether safely detached. Temperature log verified: Never exceeded <strong>4.3°C</strong> across the 48.2 min flight path.
                </p>

                <div className="grid grid-cols-2 gap-2 pt-1 text-xs">
                  <button
                    onClick={onOpenInvoice}
                    className="p-2.5 rounded-xl bg-[#ffffff] dark:bg-slate-800 text-[#006194] dark:text-[#38bdf8] font-semibold hover:bg-[#eaedff] dark:hover:bg-slate-700 transition-colors flex items-center justify-center gap-1 border border-[#bfc7d2]/30 dark:border-slate-700 cursor-pointer shadow-xs"
                  >
                    <span className="material-symbols-outlined text-base">receipt</span>
                    <span>Invoice PDF</span>
                  </button>

                  <button
                    onClick={onBackToStore}
                    className="p-2.5 rounded-xl bg-[#006194] dark:bg-[#0284c7] text-white font-semibold hover:bg-[#007bb9] dark:hover:bg-[#0369a1] transition-colors flex items-center justify-center gap-1 cursor-pointer shadow-xs"
                  >
                    <span className="material-symbols-outlined text-base">shopping_bag</span>
                    <span>Order More</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
