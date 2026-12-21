import React, { useState } from 'react';
import { Product } from '../data/mockData';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onInstantDispatch: (product: Product, quantity: number) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onInstantDispatch,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [bundleAdded, setBundleAdded] = useState(false);

  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#020617]/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative w-full max-w-4xl bg-[#ffffff] dark:bg-[#0f172a] rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col border border-[#bfc7d2]/30 dark:border-slate-800 animate-in fade-in zoom-in-95 duration-200">
        {/* Modal Top Header */}
        <div className="p-4 sm:p-5 bg-[#f2f3ff] dark:bg-slate-800/80 flex items-center justify-between border-b border-[#bfc7d2]/30 dark:border-slate-700">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#006194] dark:text-[#38bdf8] text-xl">medical_information</span>
            <span className="text-sm font-bold text-[#131b2e] dark:text-white">
              Clinical Product Specifications &amp; Dispatch Protocol
            </span>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#eaedff] dark:bg-slate-700 hover:bg-[#dae2fd] dark:hover:bg-slate-600 flex items-center justify-center text-[#131b2e] dark:text-white transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-lg">close</span>
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            {/* Left: Gallery & Cryo Telemetry */}
            <div className="space-y-4">
              <div className="w-full h-72 rounded-2xl bg-[#f2f3ff] dark:bg-slate-800/80 overflow-hidden flex items-center justify-center relative border border-[#bfc7d2]/30 dark:border-slate-700">
                <img
                  src={product.image}
                  alt={product.imageAlt}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#020617]/85 backdrop-blur-md text-[#38bdf8] font-mono text-[11px] font-bold flex items-center gap-1.5 shadow-md border border-[#38bdf8]/30">
                  <span className="material-symbols-outlined text-xs">flight</span>
                  SOLARIS {product.speedMin}-MIN READY
                </div>
              </div>

              {/* Cryogenic standard callout */}
              <div className="p-3.5 rounded-xl bg-[#c9e6ff]/30 dark:bg-sky-950/40 border border-[#006194]/20 dark:border-sky-800/60 flex items-start gap-3">
                <span className="material-symbols-outlined text-[#006194] dark:text-[#38bdf8] text-xl mt-0.5">ac_unit</span>
                <div className="space-y-1">
                  <span className="text-xs font-bold text-[#131b2e] dark:text-white block">Cryogenic Telemetry Standard</span>
                  <p className="text-xs text-[#3f4850] dark:text-slate-300 leading-relaxed">
                    {product.storage} Delivered in temperature-monitored SOLARIS cold-cube container strictly between 2°C - 8°C throughout urban flight corridors.
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Info, Price & Actions */}
            <div className="space-y-4">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-[#006194] dark:text-[#38bdf8] font-bold">
                  {product.manufacturer}
                </span>
                <h3 className="text-2xl font-bold text-[#131b2e] dark:text-white mt-1">{product.name}</h3>
                <p className="text-sm text-[#3f4850] dark:text-slate-400 mt-0.5">{product.generic}</p>

                <div className="flex items-center gap-2 mt-2">
                  <div className="flex text-[#f59e0b]">
                    {[...Array(5)].map((_, i) => (
                      <span
                        key={i}
                        className="material-symbols-outlined text-sm"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        star
                      </span>
                    ))}
                  </div>
                  <span className="text-xs font-bold text-[#131b2e] dark:text-white">{product.rating}</span>
                  <span className="text-xs text-[#707881] dark:text-slate-400">({product.reviewsCount} verified patient reviews)</span>
                </div>
              </div>

              {/* Price display */}
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-black text-[#131b2e] dark:text-white font-mono">
                  ${product.price.toFixed(2)}
                </span>
                <span className="text-sm line-through text-[#707881] dark:text-slate-500">
                  ${product.originalPrice.toFixed(2)}
                </span>
                <span className="text-xs font-bold text-[#059669] dark:text-[#34d399] bg-[#059669]/10 dark:bg-emerald-950/60 px-2 py-0.5 rounded font-mono">
                  Save {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                </span>
              </div>

              {/* Composition & Clinical dosage */}
              <div className="space-y-2 p-3.5 rounded-xl bg-[#f2f3ff] dark:bg-slate-800/80 text-xs border border-transparent dark:border-slate-700">
                <div>
                  <span className="text-[#131b2e] dark:text-slate-200 font-semibold block">Clinical Composition:</span>
                  <p className="text-[#3f4850] dark:text-slate-400">{product.composition}</p>
                </div>
                <div>
                  <span className="text-[#131b2e] dark:text-slate-200 font-semibold block">Administration / Dosage:</span>
                  <p className="text-[#3f4850] dark:text-slate-400">{product.dosage}</p>
                </div>
              </div>

              {/* Quantity Stepper & Buttons */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-3">
                  <div className="flex items-center bg-[#eaedff] dark:bg-slate-800 rounded-xl p-1 border border-[#bfc7d2]/30 dark:border-slate-700">
                    <button
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="w-8 h-8 rounded-lg bg-[#ffffff] dark:bg-slate-700 flex items-center justify-center text-[#131b2e] dark:text-white font-bold shadow-xs hover:bg-[#f2f3ff] dark:hover:bg-slate-600 transition-colors cursor-pointer"
                    >
                      -
                    </button>
                    <span className="w-10 text-center font-mono text-sm font-bold text-[#131b2e] dark:text-white">{quantity}</span>
                    <button
                      onClick={() => setQuantity((q) => q + 1)}
                      className="w-8 h-8 rounded-lg bg-[#ffffff] dark:bg-slate-700 flex items-center justify-center text-[#131b2e] dark:text-white font-bold shadow-xs hover:bg-[#f2f3ff] dark:hover:bg-slate-600 transition-colors cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                  <span className="text-xs text-[#3f4850] dark:text-slate-400">In stock at SkyHub Central (Hub-02)</span>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => {
                      onAddToCart(product, quantity);
                      onClose();
                    }}
                    className="flex-1 py-3 rounded-xl bg-[#006194] dark:bg-[#0284c7] hover:bg-[#007bb9] dark:hover:bg-[#0369a1] text-white text-sm font-bold flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-lg">add_shopping_cart</span>
                    <span>Add to Cart</span>
                  </button>

                  <button
                    onClick={() => {
                      onInstantDispatch(product, quantity);
                      onClose();
                    }}
                    className="flex-1 py-3 rounded-xl bg-[#39b8fd] dark:bg-[#0ea5e9] hover:bg-[#0ea5e9] dark:hover:bg-[#0284c7] text-[#001e2f] dark:text-white text-sm font-bold flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-lg">flight_takeoff</span>
                    <span>Instant Drone Dispatch</span>
                  </button>
                </div>
              </div>

              {/* Frequently Bought Together Bundle */}
              <div className="pt-4 border-t border-[#bfc7d2]/20 dark:border-slate-800 bg-[#f2f3ff]/60 dark:bg-slate-800/50 p-4 rounded-2xl space-y-2">
                <span className="font-mono text-xs uppercase font-bold text-[#131b2e] dark:text-white block">
                  Frequently Bought Together
                </span>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[#006194] dark:text-[#38bdf8] text-lg">vaccines</span>
                    <span className="text-xs text-[#131b2e] dark:text-slate-200 font-medium">
                      BD Ultra-Fine Pen Needles 4mm (100-pack)
                    </span>
                  </div>
                  <button
                    onClick={() => setBundleAdded(!bundleAdded)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                      bundleAdded
                        ? 'bg-[#059669] text-white'
                        : 'bg-[#cce5ff] dark:bg-sky-950 text-[#001d31] dark:text-sky-200 hover:bg-[#c9e6ff]'
                    }`}
                  >
                    {bundleAdded ? '✓ Added' : '+ Add $12.00'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
