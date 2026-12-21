import React from 'react';
import { LOGO_URL, DOCTOR_AVATAR_URL } from '../data/mockData';

interface HeaderProps {
  currentView: 'market' | 'telemetry' | 'prescriptions' | 'orders';
  onSwitchView: (view: 'market' | 'telemetry' | 'prescriptions' | 'orders') => void;
  cartCount: number;
  cartTotal: number;
  activeCategory: string;
  onSelectCategory: (cat: string) => void;
  onOpenCart: () => void;
  onOpenNotifications: () => void;
  onOpenUploadRx: () => void;
  searchTerm: string;
  onSearchChange: (query: string) => void;
  hasActiveFlight: boolean;
  unreadNotifications: boolean;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onSwitchView,
  cartCount,
  cartTotal,
  activeCategory,
  onSelectCategory,
  onOpenCart,
  onOpenNotifications,
  onOpenUploadRx,
  searchTerm,
  onSearchChange,
  hasActiveFlight,
  unreadNotifications,
  isDarkMode,
  onToggleDarkMode,
}) => {
  const searchInputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#ffffff]/95 dark:bg-[#0b1120]/95 backdrop-blur-xl border-b border-[#bfc7d2]/30 dark:border-slate-800 shadow-[0_1px_8px_rgba(0,0,0,0.04)] dark:shadow-[0_1px_12px_rgba(0,0,0,0.4)] transition-colors duration-200">
      {/* Top Header Row (64px) */}
      <div className="h-16 max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-3">
        {/* Brand & Location */}
        <div className="flex items-center gap-4 shrink-0">
          <button
            onClick={() => onSwitchView('market')}
            className="flex items-center gap-3 cursor-pointer group text-left transition-transform active:scale-98"
          >
            <div className="p-1 rounded-lg bg-white dark:bg-slate-800/80 shadow-xs border border-transparent dark:border-slate-700/50">
              <img
                src={LOGO_URL}
                alt="INSU-D Medical Drone Logo"
                className="h-7 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg tracking-tight text-[#131b2e] dark:text-white leading-none group-hover:text-[#006194] dark:group-hover:text-[#38bdf8] transition-colors">
                INSU-D
              </span>
              <span className="text-[11px] font-mono text-[#006194] dark:text-[#38bdf8] font-medium tracking-normal mt-0.5">
                Intelligence Behind Every Medicine
              </span>
            </div>
          </button>

          {/* Location & SkyPad Beacon indicator */}
          <div className="hidden xl:flex items-center gap-2 pl-3 py-1 cursor-pointer group border-l border-[#bfc7d2]/30 dark:border-slate-800">
            <span className="material-symbols-outlined text-[#006194] dark:text-[#38bdf8] text-xl">near_me</span>
            <div className="flex flex-col">
              <span className="text-xs text-[#3f4850] dark:text-slate-400 leading-tight">Deliver to Alex</span>
              <span className="text-xs text-[#131b2e] dark:text-slate-200 font-semibold leading-tight">
                Metro City 10001 <span className="text-[#006947] dark:text-[#4edea3] font-mono text-[11px] font-normal">(SOLARIS 04)</span>
              </span>
            </div>
          </div>
        </div>

        {/* Global Search Bar */}
        <div className="flex-1 max-w-2xl mx-1 sm:mx-2">
          <div className="relative flex items-center h-10 w-full rounded-xl bg-[#f2f3ff] dark:bg-slate-800/80 shadow-[0_1px_4px_rgba(0,0,0,0.02)] border border-[#bfc7d2]/40 dark:border-slate-700 focus-within:ring-2 focus-within:ring-[#006194]/40 dark:focus-within:ring-[#38bdf8]/40 focus-within:border-[#006194] dark:focus-within:border-[#38bdf8]">
            <div className="relative shrink-0 hidden sm:block">
              <select
                value={activeCategory}
                onChange={(e) => onSelectCategory(e.target.value)}
                className="h-10 pl-3 pr-7 bg-[#eaedff] dark:bg-slate-700/80 rounded-l-xl text-xs text-[#131b2e] dark:text-slate-200 font-medium border-r border-[#bfc7d2]/30 dark:border-slate-700 focus:outline-none cursor-pointer appearance-none"
              >
                <option value="All">All Categories</option>
                <option value="Prescription Rx">Prescription Rx</option>
                <option value="Cold-Chain Insulin">Cold-Chain Insulin</option>
                <option value="Emergency & Trauma">Trauma Care</option>
                <option value="Rapid Drone SOS">Rapid Drone SOS</option>
              </select>
              <span className="material-symbols-outlined absolute right-1.5 top-2.5 text-[#3f4850] dark:text-slate-400 pointer-events-none text-base">
                expand_more
              </span>
            </div>

            <input
              ref={searchInputRef}
              type="text"
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search medicines, healthcare products, cold-chain insulin..."
              className="w-full h-10 px-3 bg-transparent text-sm text-[#131b2e] dark:text-white placeholder:text-[#707881] dark:placeholder:text-slate-400 focus:outline-none"
            />

            <div className="flex items-center gap-1.5 pr-1.5">
              <kbd className="hidden md:inline-block font-mono text-[10px] bg-[#eaedff] dark:bg-slate-700 text-[#3f4850] dark:text-slate-300 px-1.5 py-0.5 rounded font-semibold border border-[#bfc7d2]/40 dark:border-slate-600">
                ⌘K
              </kbd>
              <button
                type="button"
                onClick={() => searchInputRef.current?.focus()}
                className="h-8 w-8 rounded-lg bg-[#006194] dark:bg-[#007bb9] hover:bg-[#007bb9] dark:hover:bg-[#38bdf8] text-white flex items-center justify-center transition-colors shadow-sm cursor-pointer"
              >
                <span className="material-symbols-outlined text-lg">search</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Status & Navigation Controls */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Live Flight Corridors Pulse (1-Hour Timing) */}
          <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#f2f3ff] dark:bg-slate-800/80 border border-[#bfc7d2]/40 dark:border-slate-700">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4edea3] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#006947] dark:bg-[#4edea3]"></span>
            </span>
            <span className="font-mono text-xs text-[#131b2e] dark:text-slate-200 font-semibold tracking-tight">
              SOLARIS Active: <span className="text-[#006947] dark:text-[#4edea3] font-bold">52 min avg</span>
            </span>
          </div>

          {/* Theme Toggle Button (Light / Dark) */}
          <button
            onClick={onToggleDarkMode}
            className="p-2 rounded-xl text-[#3f4850] dark:text-slate-300 hover:bg-[#eaedff] dark:hover:bg-slate-800 hover:text-[#006194] dark:hover:text-[#38bdf8] transition-all border border-[#bfc7d2]/30 dark:border-slate-700 flex items-center justify-center cursor-pointer shadow-xs"
            title={isDarkMode ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
            aria-label="Toggle Dark / Light Theme"
          >
            <span className="material-symbols-outlined text-xl">
              {isDarkMode ? 'light_mode' : 'dark_mode'}
            </span>
          </button>

          {/* Upload Rx Button */}
          <button
            onClick={onOpenUploadRx}
            className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[#3f4850] dark:text-slate-300 hover:bg-[#eaedff] dark:hover:bg-slate-800 hover:text-[#006194] dark:hover:text-[#38bdf8] transition-all font-medium text-xs border border-transparent hover:border-[#bfc7d2]/40 dark:hover:border-slate-700 cursor-pointer"
          >
            <span className="material-symbols-outlined text-base text-[#006194] dark:text-[#38bdf8]">receipt_long</span>
            <span>Upload Rx</span>
          </button>

          {/* Orders & Returns */}
          <button
            onClick={() => onSwitchView('orders')}
            className="hidden sm:flex flex-col px-2.5 py-1 text-left rounded-xl text-[#3f4850] dark:text-slate-300 hover:bg-[#eaedff] dark:hover:bg-slate-800 hover:text-[#131b2e] dark:hover:text-white transition-all cursor-pointer"
          >
            <span className="text-[11px] text-[#707881] dark:text-slate-400 leading-none">Orders &amp;</span>
            <span className="text-xs font-semibold leading-tight">Returns</span>
          </button>

          {/* Notifications Trigger */}
          <button
            onClick={onOpenNotifications}
            className="relative p-2 text-[#3f4850] dark:text-slate-300 hover:text-[#131b2e] dark:hover:text-white rounded-xl hover:bg-[#eaedff] dark:hover:bg-slate-800 transition-all cursor-pointer"
            title="Flight & Regulatory Telemetry"
          >
            <span className="material-symbols-outlined text-xl">notifications</span>
            {unreadNotifications && (
              <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-[#ef4444] rounded-full animate-pulse"></span>
            )}
          </button>

          {/* Cart Bag Icon with Live Count */}
          <button
            onClick={onOpenCart}
            className="relative flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#eaedff] dark:bg-slate-800 text-[#131b2e] dark:text-white hover:bg-[#dae2fd] dark:hover:bg-slate-700 transition-all border border-[#bfc7d2]/40 dark:border-slate-700 shadow-xs cursor-pointer"
          >
            <span className="material-symbols-outlined text-lg text-[#006194] dark:text-[#38bdf8]">shopping_bag</span>
            <span className="font-bold text-sm text-[#006194] dark:text-[#38bdf8]">{cartCount}</span>
          </button>

          {/* User Account / Doctor Avatar */}
          <button
            onClick={() => onSwitchView('prescriptions')}
            className="flex items-center gap-2 pl-1 cursor-pointer group text-left"
          >
            <img
              src={DOCTOR_AVATAR_URL}
              alt="Alex Turner profile"
              className="w-8 h-8 rounded-full object-cover ring-2 ring-[#006194]/20 dark:ring-[#38bdf8]/40 group-hover:ring-[#006194] dark:group-hover:ring-[#38bdf8] transition-all"
              referrerPolicy="no-referrer"
            />
            <div className="hidden xl:flex flex-col">
              <span className="text-[11px] text-[#3f4850] dark:text-slate-400 leading-none">Hello, Alex</span>
              <span className="text-xs text-[#131b2e] dark:text-slate-200 font-semibold leading-tight">Account &amp; Rx</span>
            </div>
          </button>
        </div>
      </div>

      {/* Sub-Header Navigation Row (48px) */}
      <div className="h-11 border-t border-[#bfc7d2]/20 dark:border-slate-800 bg-[#faf8ff] dark:bg-[#0f172a] px-4 sm:px-6 flex items-center justify-between overflow-x-auto scrollbar-none transition-colors duration-200">
        <nav className="flex items-center gap-1 py-1">
          {[
            { label: 'All Medicines', key: 'All' },
            { label: 'Prescription Drugs', key: 'Prescription Rx' },
            { label: 'Cold-Chain Insulin', key: 'Cold-Chain Insulin' },
            { label: 'First Aid & Trauma', key: 'Emergency & Trauma' },
            { label: 'Chronic Care', key: 'Chronic Care' },
            { label: 'Diagnostic Devices', key: 'Diagnostic Devices' },
            { label: 'Rapid Drone SOS', key: 'Emergency Priority' },
            { label: 'Health Deals', key: 'Deals' },
          ].map((navItem) => {
            const isActive = activeCategory === navItem.key;
            return (
              <button
                key={navItem.key}
                onClick={() => {
                  onSelectCategory(navItem.key);
                  if (currentView !== 'market') onSwitchView('market');
                }}
                className={`px-3 py-1 rounded-lg text-xs whitespace-nowrap transition-colors font-medium cursor-pointer ${
                  isActive
                    ? 'text-[#006194] dark:text-[#38bdf8] font-bold bg-[#eaedff] dark:bg-slate-800'
                    : 'text-[#3f4850] dark:text-slate-400 hover:text-[#131b2e] dark:hover:text-slate-200 hover:bg-[#f2f3ff] dark:hover:bg-slate-800/60'
                }`}
              >
                {navItem.label}
              </button>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-4 text-[#3f4850] dark:text-slate-400 font-mono text-[11px] shrink-0 pl-4">
          <span className="flex items-center gap-1 text-[#006947] dark:text-[#4edea3] font-semibold">
            <span className="material-symbols-outlined text-sm">ac_unit</span>
            2°C - 8°C Guaranteed
          </span>
          <span className="flex items-center gap-1 text-[#059669] dark:text-[#34d399] font-semibold">
            <span className="material-symbols-outlined text-sm">verified_user</span>
            CDSCO / FDA Verified
          </span>
        </div>
      </div>

      {/* Sticky Interactive View Mode Switcher Bar */}
      <div className="bg-[#f2f3ff]/95 dark:bg-[#0f172a]/95 backdrop-blur-md px-4 sm:px-6 py-2.5 flex items-center justify-between border-t border-[#bfc7d2]/20 dark:border-slate-800 transition-colors duration-200">
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none">
          <button
            onClick={() => onSwitchView('market')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 shadow-xs cursor-pointer ${
              currentView === 'market'
                ? 'bg-[#006194] dark:bg-[#0284c7] text-white shadow-sm'
                : 'bg-[#eaedff] dark:bg-slate-800 text-[#131b2e] dark:text-slate-200 hover:bg-[#dae2fd] dark:hover:bg-slate-700'
            }`}
          >
            <span className="material-symbols-outlined text-base">storefront</span>
            <span>Marketplace</span>
          </button>

          <button
            onClick={() => onSwitchView('telemetry')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 shadow-xs cursor-pointer ${
              currentView === 'telemetry'
                ? 'bg-[#006194] dark:bg-[#0284c7] text-white shadow-sm'
                : 'bg-[#eaedff] dark:bg-slate-800 text-[#131b2e] dark:text-slate-200 hover:bg-[#dae2fd] dark:hover:bg-slate-700'
            }`}
          >
            <span className="relative flex h-2 w-2 mr-0.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#38bdf8] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#006194] dark:bg-[#38bdf8]"></span>
            </span>
            <span className="material-symbols-outlined text-base text-[#38bdf8]">radar</span>
            <span>Active Drone Hub</span>
            {hasActiveFlight && (
              <span className="font-mono text-[10px] bg-[#c9e6ff] dark:bg-sky-900/60 text-[#001e2f] dark:text-sky-200 px-1.5 py-0.5 rounded-full font-bold">
                SOLARIS-07
              </span>
            )}
          </button>

          <button
            onClick={() => onSwitchView('prescriptions')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 shadow-xs cursor-pointer ${
              currentView === 'prescriptions'
                ? 'bg-[#006194] dark:bg-[#0284c7] text-white shadow-sm'
                : 'bg-[#eaedff] dark:bg-slate-800 text-[#131b2e] dark:text-slate-200 hover:bg-[#dae2fd] dark:hover:bg-slate-700'
            }`}
          >
            <span className="material-symbols-outlined text-base text-[#059669] dark:text-[#34d399]">prescriptions</span>
            <span>Rx Wallet</span>
          </button>

          <button
            onClick={() => onSwitchView('orders')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 shadow-xs cursor-pointer ${
              currentView === 'orders'
                ? 'bg-[#006194] dark:bg-[#0284c7] text-white shadow-sm'
                : 'bg-[#eaedff] dark:bg-slate-800 text-[#131b2e] dark:text-slate-200 hover:bg-[#dae2fd] dark:hover:bg-slate-700'
            }`}
          >
            <span className="material-symbols-outlined text-base">history_edu</span>
            <span>Order History</span>
          </button>
        </div>

        {/* Quick Drawers Trigger Pill on Right */}
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenCart}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#cce5ff] dark:bg-sky-950 text-[#001d31] dark:text-sky-200 hover:bg-[#c9e6ff] dark:hover:bg-sky-900 transition-colors shadow-xs font-medium text-xs border border-transparent dark:border-sky-800 cursor-pointer"
          >
            <span className="material-symbols-outlined text-base text-[#006194] dark:text-[#38bdf8]">shopping_basket</span>
            <span className="font-bold text-[#006194] dark:text-[#38bdf8]">{cartCount}</span>
            <span className="hidden md:inline font-mono uppercase text-[#006194] dark:text-[#38bdf8] font-semibold text-[11px]">
              | ${cartTotal.toFixed(2)}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
