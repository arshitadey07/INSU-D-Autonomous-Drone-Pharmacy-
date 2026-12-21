import React from 'react';
import { Product } from '../data/mockData';

interface ProductCardProps {
  product: Product;
  onOpenDetail: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onOpenDetail,
  onAddToCart,
}) => {
  return (
    <div className="group relative rounded-2xl bg-[#ffffff] dark:bg-[#0f172a] p-4 shadow-[0_1px_6px_rgba(0,0,0,0.04)] hover:shadow-lg dark:hover:shadow-cyan-950/30 transition-all flex flex-col justify-between border border-[#bfc7d2]/30 dark:border-slate-800">
      {/* Top Status Badges */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-1 flex-wrap">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#cce5ff] dark:bg-sky-950 text-[#001d31] dark:text-sky-200 font-mono text-[11px] font-bold border border-transparent dark:border-sky-800/60">
            <span className="material-symbols-outlined text-xs">flight</span>
            {product.speedMin}m SOLARIS
          </span>

          <div className="flex items-center gap-1">
            {product.isCold && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#c9e6ff]/40 dark:bg-sky-900/40 text-[#006194] dark:text-[#38bdf8] font-mono text-[11px] font-bold border border-[#006194]/20 dark:border-sky-700/50">
                <span className="material-symbols-outlined text-xs">ac_unit</span>
                2-8°C
              </span>
            )}
            <span
              className={`px-2 py-0.5 rounded-md font-mono text-[11px] font-semibold ${
                product.isRx
                  ? 'bg-[#ffdad6] dark:bg-rose-950/60 text-[#93000a] dark:text-rose-300 border border-transparent dark:border-rose-900/50'
                  : 'bg-[#eaedff] dark:bg-slate-800 text-[#131b2e] dark:text-slate-300'
              }`}
            >
              {product.isRx ? 'Rx Req' : 'OTC'}
            </span>
          </div>
        </div>

        {/* Product Visual Container */}
        <div
          onClick={() => onOpenDetail(product)}
          className="w-full h-44 rounded-xl bg-[#f2f3ff] dark:bg-slate-800/80 overflow-hidden cursor-pointer relative flex items-center justify-center border border-[#bfc7d2]/20 dark:border-slate-700/60"
        >
          <img
            src={product.image}
            alt={product.imageAlt}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            referrerPolicy="no-referrer"
          />

          {/* Emergency Tag */}
          {product.isSOS && (
            <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-[#ef4444] text-white font-mono text-[10px] font-bold tracking-wider shadow-sm">
              EMERGENCY PRIORITY
            </span>
          )}
        </div>

        {/* Product Text Details */}
        <div className="space-y-1">
          <span className="font-mono text-[11px] text-[#006194] dark:text-[#38bdf8] uppercase font-bold tracking-wide">
            {product.manufacturer}
          </span>
          <h4
            onClick={() => onOpenDetail(product)}
            className="text-base font-bold text-[#131b2e] dark:text-white hover:text-[#006194] dark:hover:text-[#38bdf8] cursor-pointer line-clamp-1 transition-colors"
          >
            {product.name}
          </h4>
          <p className="text-xs text-[#3f4850] dark:text-slate-400 line-clamp-1">{product.generic}</p>

          {/* Rating */}
          <div className="flex items-center gap-1.5 pt-1">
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
            <span className="text-xs text-[#707881] dark:text-slate-400">({product.reviewsCount})</span>
          </div>
        </div>
      </div>

      {/* Price & Action Row */}
      <div className="pt-4 flex items-center justify-between gap-2 border-t border-[#bfc7d2]/20 dark:border-slate-800 mt-3">
        <div className="flex flex-col">
          <span className="text-lg font-black text-[#131b2e] dark:text-white font-mono tracking-tight">
            ${product.price.toFixed(2)}
          </span>
          <span className="text-xs line-through text-[#707881] dark:text-slate-500">
            ${product.originalPrice.toFixed(2)}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => onOpenDetail(product)}
            className="p-2 rounded-xl bg-[#eaedff] dark:bg-slate-800 hover:bg-[#dae2fd] dark:hover:bg-slate-700 text-[#131b2e] dark:text-slate-200 transition-colors cursor-pointer"
            title="Quick View"
          >
            <span className="material-symbols-outlined text-base">visibility</span>
          </button>

          <button
            onClick={() => onAddToCart(product)}
            className="px-3.5 py-2 rounded-xl bg-[#006194] dark:bg-[#0284c7] hover:bg-[#007bb9] dark:hover:bg-[#0369a1] text-white text-xs font-bold flex items-center gap-1.5 transition-transform active:scale-95 shadow-sm cursor-pointer"
          >
            <span className="material-symbols-outlined text-base">add_shopping_cart</span>
            <span>Add</span>
          </button>
        </div>
      </div>
    </div>
  );
};
