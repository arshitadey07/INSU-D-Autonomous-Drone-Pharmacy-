import React, { useState, useMemo } from 'react';
import { Product } from '../data/mockData';
import { ProductCard } from './ProductCard';

interface MarketplaceViewProps {
  products: Product[];
  activeCategory: string;
  onSelectCategory: (cat: string) => void;
  searchTerm: string;
  onSearchChange: (val: string) => void;
  onOpenProductDetail: (product: Product) => void;
  onAddToCart: (product: Product, quantity?: number) => void;
  onToast: (msg: string) => void;
}

export const MarketplaceView: React.FC<MarketplaceViewProps> = ({
  products,
  activeCategory,
  onSelectCategory,
  searchTerm,
  onSearchChange,
  onOpenProductDetail,
  onAddToCart,
  onToast,
}) => {
  const [filterCold, setFilterCold] = useState(false);
  const [filterSOS, setFilterSOS] = useState(false);
  const [rxRequirement, setRxRequirement] = useState<'all' | 'rx' | 'otc'>('all');
  const [maxPrice, setMaxPrice] = useState(80);
  const [sortBy, setSortBy] = useState<'speed' | 'relevance' | 'price-asc' | 'price-desc' | 'rating'>('speed');

  // Filtered & Sorted Products
  const filteredProducts = useMemo(() => {
    let result = products.filter((med) => {
      // Category match
      if (activeCategory === 'Emergency Priority') {
        if (!med.isSOS) return false;
      } else if (activeCategory === 'Deals') {
        if (med.price >= med.originalPrice) return false;
      } else if (activeCategory !== 'All' && med.category !== activeCategory) {
        return false;
      }

      // Search match
      if (searchTerm.trim()) {
        const q = searchTerm.toLowerCase();
        const matchesName = med.name.toLowerCase().includes(q);
        const matchesGeneric = med.generic.toLowerCase().includes(q);
        const matchesCategory = med.category.toLowerCase().includes(q);
        const matchesMfr = med.manufacturer.toLowerCase().includes(q);
        if (!matchesName && !matchesGeneric && !matchesCategory && !matchesMfr) return false;
      }

      // Checkbox filters
      if (filterCold && !med.isCold) return false;
      if (filterSOS && !med.isSOS) return false;

      // Rx radio
      if (rxRequirement === 'rx' && !med.isRx) return false;
      if (rxRequirement === 'otc' && med.isRx) return false;

      // Price limit
      if (med.price > maxPrice) return false;

      return true;
    });

    // Sorting
    return [...result].sort((a, b) => {
      if (sortBy === 'speed') return a.speedMin - b.speedMin;
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });
  }, [products, activeCategory, searchTerm, filterCold, filterSOS, rxRequirement, maxPrice, sortBy]);

  const handleResetFilters = () => {
    setFilterCold(false);
    setFilterSOS(false);
    setRxRequirement('all');
    setMaxPrice(80);
    setSortBy('speed');
    onSelectCategory('All');
    onSearchChange('');
    onToast('Filters reset to default');
  };

  const handleQuickPreset = (nameQuery: string) => {
    onSearchChange(nameQuery);
    onToast(`Applied quick preset for ${nameQuery}`);
  };

  return (
    <div className="w-full flex flex-col space-y-6">
      {/* Category Pills Strip */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 pt-4">
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none py-1">
          {[
            { label: 'All Medications', key: 'All' },
            { label: '❄️ Cold-Chain Insulin', key: 'Cold-Chain Insulin' },
            { label: '📋 Prescription Rx', key: 'Prescription Rx' },
            { label: '🚨 Emergency & Trauma', key: 'Emergency & Trauma' },
            { label: '💊 OTC & Pain Relief', key: 'OTC & Pain Relief' },
            { label: '🩸 Chronic Care', key: 'Chronic Care' },
            { label: '🩺 Diagnostic Devices', key: 'Diagnostic Devices' },
          ].map((pill) => {
            const isSelected = activeCategory === pill.key;
            return (
              <button
                key={pill.key}
                onClick={() => onSelectCategory(pill.key)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#006194] dark:bg-[#0284c7] text-white shadow-sm'
                    : 'bg-[#eaedff] dark:bg-slate-800 text-[#131b2e] dark:text-slate-200 hover:bg-[#dae2fd] dark:hover:bg-slate-700'
                }`}
              >
                {pill.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Workspace: Filters Sidebar (3 cols) + Catalog (9 cols) */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Filters Sidebar */}
          <aside className="lg:col-span-3 space-y-5">
            {/* Quick Flight Presets */}
            <div className="p-4 rounded-2xl bg-[#ffffff] dark:bg-[#0f172a] shadow-sm border border-[#bfc7d2]/30 dark:border-slate-800 space-y-3">
              <span className="text-xs font-bold text-[#131b2e] dark:text-white uppercase flex items-center gap-1.5 font-mono">
                <span className="material-symbols-outlined text-[#006194] dark:text-[#38bdf8] text-base">saved_search</span>
                Quick Flight Presets
              </span>

              <div className="flex flex-col gap-1.5 text-xs">
                <button
                  onClick={() => handleQuickPreset('Insulin Glargine')}
                  className="text-left px-3 py-2 rounded-xl bg-[#f2f3ff] dark:bg-slate-800/80 hover:bg-[#eaedff] dark:hover:bg-slate-700 text-[#006194] dark:text-[#38bdf8] font-medium flex items-center justify-between transition-colors cursor-pointer"
                >
                  <span>Insulin Glargine (Lantus)</span>
                  <span className="font-mono text-[11px] text-[#006947] dark:text-[#4edea3] font-bold">52m</span>
                </button>

                <button
                  onClick={() => handleQuickPreset('Paracetamol 650mg')}
                  className="text-left px-3 py-2 rounded-xl bg-[#f2f3ff] dark:bg-slate-800/80 hover:bg-[#eaedff] dark:hover:bg-slate-700 text-[#006194] dark:text-[#38bdf8] font-medium flex items-center justify-between transition-colors cursor-pointer"
                >
                  <span>Paracetamol 650mg (Dolo)</span>
                  <span className="font-mono text-[11px] text-[#006947] dark:text-[#4edea3] font-bold">44m</span>
                </button>

                <button
                  onClick={() => handleQuickPreset('Epinephrine')}
                  className="text-left px-3 py-2 rounded-xl bg-[#f2f3ff] dark:bg-slate-800/80 hover:bg-[#eaedff] dark:hover:bg-slate-700 text-[#006194] dark:text-[#38bdf8] font-medium flex items-center justify-between transition-colors cursor-pointer"
                >
                  <span>Epinephrine Auto-Injector</span>
                  <span className="font-mono text-[11px] text-[#ef4444] font-bold">35m SOS</span>
                </button>

                <button
                  onClick={() => handleQuickPreset('Glucose')}
                  className="text-left px-3 py-2 rounded-xl bg-[#f2f3ff] dark:bg-slate-800/80 hover:bg-[#eaedff] dark:hover:bg-slate-700 text-[#006194] dark:text-[#38bdf8] font-medium flex items-center justify-between transition-colors cursor-pointer"
                >
                  <span>Accu-Chek Blood Meter</span>
                  <span className="font-mono text-[11px] text-[#006947] dark:text-[#4edea3] font-bold">55m</span>
                </button>
              </div>
            </div>

            {/* Main Filter Controls */}
            <div className="p-5 rounded-2xl bg-[#ffffff] dark:bg-[#0f172a] shadow-sm border border-[#bfc7d2]/30 dark:border-slate-800 space-y-5">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-[#131b2e] dark:text-white">Filter Products</h3>
                <button
                  onClick={handleResetFilters}
                  className="font-mono text-[11px] text-[#006194] dark:text-[#38bdf8] hover:underline font-bold cursor-pointer"
                >
                  Reset
                </button>
              </div>

              {/* Delivery Speed / Modes (1-Hour Timing) */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-[#131b2e] dark:text-slate-200 flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-sm text-[#006194] dark:text-[#38bdf8]">schedule</span>
                  Delivery Mode
                </label>
                <div className="space-y-2 text-xs text-[#3f4850] dark:text-slate-400">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={true}
                      readOnly
                      className="rounded text-[#006194] focus:ring-[#006194] w-4 h-4 cursor-pointer"
                    />
                    <span className="font-semibold text-[#131b2e] dark:text-white">SOLARIS 1-Hour Drone Ready</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={filterCold}
                      onChange={(e) => setFilterCold(e.target.checked)}
                      className="rounded text-[#006194] focus:ring-[#006194] w-4 h-4 cursor-pointer"
                    />
                    <span>Cold-Chain Verified (2°C - 8°C)</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={filterSOS}
                      onChange={(e) => setFilterSOS(e.target.checked)}
                      className="rounded text-[#006194] focus:ring-[#006194] w-4 h-4 cursor-pointer"
                    />
                    <span>Priority Emergency SOS Items</span>
                  </label>
                </div>
              </div>

              {/* Prescription Requirement */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-[#131b2e] dark:text-slate-200 flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-sm text-[#006947] dark:text-[#4edea3]">medical_services</span>
                  Prescription Requirement
                </label>
                <div className="space-y-2 text-xs text-[#3f4850] dark:text-slate-400">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="rxReq"
                      checked={rxRequirement === 'all'}
                      onChange={() => setRxRequirement('all')}
                      className="text-[#006194] focus:ring-[#006194] cursor-pointer"
                    />
                    <span>All Products</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="rxReq"
                      checked={rxRequirement === 'rx'}
                      onChange={() => setRxRequirement('rx')}
                      className="text-[#006194] focus:ring-[#006194] cursor-pointer"
                    />
                    <span>Prescription Required (Rx)</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="rxReq"
                      checked={rxRequirement === 'otc'}
                      onChange={() => setRxRequirement('otc')}
                      className="text-[#006194] focus:ring-[#006194] cursor-pointer"
                    />
                    <span>Over-The-Counter (OTC Only)</span>
                  </label>
                </div>
              </div>

              {/* Max Price Range Slider */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-[#131b2e] dark:text-slate-200">Max Price</span>
                  <span className="text-[#006194] dark:text-[#38bdf8] font-mono">${maxPrice.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="80"
                  step="1"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(parseFloat(e.target.value))}
                  className="w-full accent-[#006194] dark:accent-[#38bdf8] cursor-pointer"
                />
              </div>

              {/* CDSCO Regulatory Safety Assurance Card */}
              <div className="p-3.5 rounded-xl bg-[#f2f3ff] dark:bg-slate-800/80 border border-[#bfc7d2]/30 dark:border-slate-700/60 space-y-1.5">
                <span className="font-mono text-[11px] text-[#059669] dark:text-[#34d399] font-bold flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">health_and_safety</span>
                  CDSCO / FDA CGMP SAFE
                </span>
                <p className="text-xs text-[#3f4850] dark:text-slate-400 leading-relaxed">
                  All dispatched items undergo tamper-evident biometric sensor sealing inside the SOLARIS Payload Pod.
                </p>
              </div>
            </div>
          </aside>

          {/* Product Grid & Search Header */}
          <main className="lg:col-span-9 space-y-6">
            {/* Header controls: Search & Sort Bar */}
            <div className="p-3.5 rounded-2xl bg-[#ffffff] dark:bg-[#0f172a] shadow-sm border border-[#bfc7d2]/30 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="relative w-full sm:w-80">
                <span className="material-symbols-outlined absolute left-3 top-2.5 text-[#707881] dark:text-slate-400 text-lg">
                  search
                </span>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search insulin, paracetamol, epinephrine..."
                  className="w-full pl-9 pr-4 py-2 rounded-xl bg-[#f2f3ff] dark:bg-slate-800 text-xs text-[#131b2e] dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#006194]/40 dark:focus:ring-[#38bdf8]/40 border border-[#bfc7d2]/30 dark:border-slate-700"
                />
              </div>

              <div className="flex items-center justify-between w-full sm:w-auto gap-4">
                <span className="text-xs text-[#3f4850] dark:text-slate-400 whitespace-nowrap">
                  Showing <strong className="text-[#131b2e] dark:text-white font-mono">{filteredProducts.length}</strong> medicines
                </span>

                <div className="flex items-center gap-2">
                  <label htmlFor="sort" className="text-xs text-[#3f4850] dark:text-slate-400 font-medium">
                    Sort:
                  </label>
                  <select
                    id="sort"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="py-1.5 px-3 rounded-xl bg-[#f2f3ff] dark:bg-slate-800 text-xs text-[#131b2e] dark:text-slate-200 font-semibold focus:outline-none border border-[#bfc7d2]/30 dark:border-slate-700 cursor-pointer"
                  >
                    <option value="speed">Delivery Speed (Fastest Drone)</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="rating">Top Customer Rating</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Product Cards Grid */}
            {filteredProducts.length === 0 ? (
              <div className="p-12 text-center rounded-3xl bg-[#ffffff] dark:bg-[#0f172a] border border-[#bfc7d2]/30 dark:border-slate-800 space-y-3">
                <span className="material-symbols-outlined text-5xl text-[#707881] dark:text-slate-500">search_off</span>
                <h4 className="text-lg font-bold text-[#131b2e] dark:text-white">No medications found</h4>
                <p className="text-xs text-[#3f4850] dark:text-slate-400">
                  Try adjusting your price slider, clearing filters, or searching for generic terms like &quot;insulin&quot; or &quot;paracetamol&quot;.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="px-4 py-2 rounded-xl bg-[#006194] dark:bg-[#0284c7] text-white text-xs font-semibold cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredProducts.map((med) => (
                  <ProductCard
                    key={med.id}
                    product={med}
                    onOpenDetail={onOpenProductDetail}
                    onAddToCart={(p) => {
                      onAddToCart(p, 1);
                      onToast(`Added ${p.name} to cart`);
                    }}
                  />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};
