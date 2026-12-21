import React, { useState } from 'react';
import { Product } from '../data/mockData';

export interface CartItemType {
  product: Product;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItemType[];
  onUpdateQty: (productId: string, delta: number) => void;
  onCheckoutComplete: () => void;
  onManageRx: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQty,
  onCheckoutComplete,
  onManageRx,
}) => {
  const [isWizard, setIsWizard] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedBeacon, setSelectedBeacon] = useState('home');
  const [selectedSpeed, setSelectedSpeed] = useState('drone');

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const handleStartCheckout = () => {
    setIsWizard(true);
    setCurrentStep(1);
  };

  const handleNextStep = () => {
    if (currentStep < 4) {
      setCurrentStep((s) => s + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep((s) => s - 1);
    } else {
      setIsWizard(false);
    }
  };

  const handleExecuteOrder = () => {
    onCheckoutComplete();
    setIsWizard(false);
    setCurrentStep(1);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#020617]/70 backdrop-blur-sm flex justify-end">
      <div className="w-full max-w-xl bg-[#ffffff] dark:bg-[#0f172a] h-full shadow-2xl flex flex-col justify-between border-l border-[#bfc7d2]/30 dark:border-slate-800 animate-in slide-in-from-right duration-300">
        {/* Top Header */}
        <div className="p-4 sm:p-5 bg-[#f2f3ff] dark:bg-slate-800/80 flex items-center justify-between border-b border-[#bfc7d2]/30 dark:border-slate-700 shrink-0">
          <div className="flex items-center gap-2.5">
            <span className="material-symbols-outlined text-[#006194] dark:text-[#38bdf8] text-2xl">
              shopping_cart_checkout
            </span>
            <div>
              <h3 className="text-base font-bold text-[#131b2e] dark:text-white">SOLARIS Dispatch Cart</h3>
              <span className="font-mono text-[11px] text-[#006947] dark:text-[#4edea3] font-semibold">
                Guaranteed Autonomous Delivery
              </span>
            </div>
          </div>

          <button
            onClick={() => {
              onClose();
              setIsWizard(false);
            }}
            className="w-8 h-8 rounded-full bg-[#eaedff] dark:bg-slate-700 hover:bg-[#dae2fd] dark:hover:bg-slate-600 flex items-center justify-center text-[#131b2e] dark:text-white transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-lg">close</span>
          </button>
        </div>

        {/* Middle Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          {!isWizard ? (
            /* STATE A: CART ITEMS */
            <div className="space-y-6">
              {cart.length === 0 ? (
                <div className="p-12 text-center text-[#3f4850] dark:text-slate-400 space-y-2">
                  <span className="material-symbols-outlined text-5xl text-[#707881] dark:text-slate-500">
                    shopping_cart
                  </span>
                  <p className="text-sm font-semibold text-[#131b2e] dark:text-white">Your SOLARIS cart is empty.</p>
                  <p className="text-xs text-[#707881] dark:text-slate-400">
                    Add cold-chain medications or first aid kits from the catalog.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {cart.map((item) => (
                    <div
                      key={item.product.id}
                      className="p-3.5 rounded-2xl bg-[#f2f3ff] dark:bg-slate-800/80 flex items-center justify-between gap-3 border border-[#bfc7d2]/20 dark:border-slate-700"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-[#eaedff] dark:bg-slate-700 overflow-hidden shrink-0 border border-[#bfc7d2]/20 dark:border-slate-600">
                          <img
                            src={item.product.image}
                            alt={item.product.imageAlt}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>

                        <div>
                          <h5 className="text-xs font-bold text-[#131b2e] dark:text-white line-clamp-1">
                            {item.product.name}
                          </h5>
                          <div className="flex items-center gap-2 font-mono text-xs mt-0.5">
                            <span className="text-[#006194] dark:text-[#38bdf8] font-bold">
                              ${item.product.price.toFixed(2)}
                            </span>
                            {item.product.isCold && (
                              <span className="text-[#006947] dark:text-[#4edea3] text-[10px] font-bold">❄️ 4°C Cryo</span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center bg-[#ffffff] dark:bg-slate-700 rounded-xl p-1 border border-[#bfc7d2]/30 dark:border-slate-600 shadow-xs">
                        <button
                          onClick={() => onUpdateQty(item.product.id, -1)}
                          className="w-7 h-7 rounded-lg bg-[#eaedff] dark:bg-slate-800 hover:bg-[#dae2fd] dark:hover:bg-slate-600 flex items-center justify-center font-bold text-xs text-[#131b2e] dark:text-white cursor-pointer"
                        >
                          -
                        </button>
                        <span className="w-7 text-center font-mono text-xs font-bold text-[#131b2e] dark:text-white">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQty(item.product.id, 1)}
                          className="w-7 h-7 rounded-lg bg-[#eaedff] dark:bg-slate-800 hover:bg-[#dae2fd] dark:hover:bg-slate-600 flex items-center justify-center font-bold text-xs text-[#131b2e] dark:text-white cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Aerial Launch Callout */}
              <div className="p-4 rounded-2xl bg-[#c9e6ff]/20 dark:bg-sky-950/40 border border-[#006194]/20 dark:border-sky-800/60 flex items-start gap-3">
                <span className="material-symbols-outlined text-[#006194] dark:text-[#38bdf8] text-xl mt-0.5">air</span>
                <div className="space-y-1">
                  <span className="text-xs font-bold text-[#131b2e] dark:text-white block">
                    SOLARIS Aerial Launch Protocol
                  </span>
                  <p className="text-xs text-[#3f4850] dark:text-slate-300 leading-relaxed">
                    Your order will automatically reserve an in-air hexacopter slot at SkyHub Central upon checkout completion.
                  </p>
                </div>
              </div>

              {/* Order Math Summary */}
              {cart.length > 0 && (
                <div className="p-4 rounded-2xl bg-[#f2f3ff] dark:bg-slate-800/80 space-y-2.5 text-xs text-[#131b2e] dark:text-slate-200 border border-[#bfc7d2]/20 dark:border-slate-700">
                  <div className="flex justify-between">
                    <span className="text-[#3f4850] dark:text-slate-400">Medicines Subtotal:</span>
                    <span className="font-mono font-bold">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#3f4850] dark:text-slate-400">SOLARIS Drone AirDrop Fee:</span>
                    <span className="text-[#006947] dark:text-[#4edea3] font-bold font-mono">FREE (Promo Launch)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#3f4850] dark:text-slate-400">Cryogenic Pod Telemetry Seal:</span>
                    <span className="font-mono text-[#059669] dark:text-[#34d399] font-semibold">$0.00</span>
                  </div>
                  <div className="pt-2 border-t border-[#bfc7d2]/30 dark:border-slate-700 flex justify-between text-sm font-bold">
                    <span>Total Payable:</span>
                    <span className="text-[#006194] dark:text-[#38bdf8] font-mono">${subtotal.toFixed(2)}</span>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* STATE B: 4-STEP CHECKOUT WIZARD */
            <div className="space-y-6">
              {/* Stepper Progress Bar */}
              <div className="flex items-center justify-between px-2">
                {[
                  { step: 1, label: 'SkyPad' },
                  { step: 2, label: 'Rx Scan' },
                  { step: 3, label: 'Flight' },
                  { step: 4, label: 'Dispatch' },
                ].map((s, idx) => (
                  <React.Fragment key={s.step}>
                    <div className="flex flex-col items-center">
                      <span
                        className={`w-7 h-7 rounded-full font-mono text-xs flex items-center justify-center font-bold ${
                          currentStep >= s.step
                            ? 'bg-[#006194] dark:bg-[#0284c7] text-white'
                            : 'bg-[#eaedff] dark:bg-slate-700 text-[#3f4850] dark:text-slate-300'
                        }`}
                      >
                        {s.step}
                      </span>
                      <span className="font-mono text-[10px] text-[#131b2e] dark:text-slate-300 mt-1 font-semibold">
                        {s.label}
                      </span>
                    </div>
                    {idx < 3 && (
                      <div
                        className={`flex-1 h-0.5 mx-2 ${
                          currentStep > idx + 1 ? 'bg-[#006194] dark:bg-[#0284c7]' : 'bg-[#bfc7d2]/30 dark:bg-slate-700'
                        }`}
                      />
                    )}
                  </React.Fragment>
                ))}
              </div>

              {/* Step 1: Select Landing Beacon */}
              {currentStep === 1 && (
                <div className="space-y-4">
                  <h4 className="text-sm font-bold text-[#131b2e] dark:text-white">
                    Step 1: Select Drone Landing Beacon
                  </h4>
                  <div className="space-y-3">
                    <div
                      onClick={() => setSelectedBeacon('home')}
                      className={`p-4 rounded-2xl cursor-pointer space-y-2 border transition-all ${
                        selectedBeacon === 'home'
                          ? 'bg-[#f2f3ff] dark:bg-slate-800 border-[#006194] dark:border-[#38bdf8] ring-2 ring-[#006194]/20'
                          : 'bg-[#faf8ff] dark:bg-slate-800/40 border-[#bfc7d2]/30 dark:border-slate-700 opacity-70'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#131b2e] dark:text-white">
                          Alex Turner (Primary SkyPad)
                        </span>
                        <span className="px-2 py-0.5 rounded bg-[#006194] dark:bg-[#0284c7] text-white font-mono text-[10px] font-bold">
                          DEFAULT
                        </span>
                      </div>
                      <p className="text-xs text-[#3f4850] dark:text-slate-400">
                        742 Evergreen Terrace, Sky-Pad Balcony Beacon #402, Metro City 10001
                      </p>
                      <div className="flex items-center gap-3 font-mono text-[11px] text-[#006194] dark:text-[#38bdf8]">
                        <span>GPS: 40.7128° N, 74.0060° W</span>
                        <span>•</span>
                        <span>Clear Overhead Area: 4.5m</span>
                      </div>
                    </div>

                    <div
                      onClick={() => setSelectedBeacon('office')}
                      className={`p-4 rounded-2xl cursor-pointer space-y-1.5 border transition-all ${
                        selectedBeacon === 'office'
                          ? 'bg-[#f2f3ff] dark:bg-slate-800 border-[#006194] dark:border-[#38bdf8] ring-2 ring-[#006194]/20'
                          : 'bg-[#faf8ff] dark:bg-slate-800/40 border-[#bfc7d2]/30 dark:border-slate-700 opacity-70'
                      }`}
                    >
                      <span className="text-xs font-bold text-[#131b2e] dark:text-white">
                        Office Rooftop Helipad (Zone B)
                      </span>
                      <p className="text-xs text-[#3f4850] dark:text-slate-400">500 Corporate Parkway, Suite 1200</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Instant Prescription Validation */}
              {currentStep === 2 && (
                <div className="space-y-4">
                  <h4 className="text-sm font-bold text-[#131b2e] dark:text-white">
                    Step 2: Prescription Instant Validation
                  </h4>

                  <div className="p-4 rounded-2xl bg-[#059669]/10 dark:bg-emerald-950/40 border border-[#059669]/20 dark:border-emerald-700 space-y-3">
                    <div className="flex items-center gap-2 text-[#059669] dark:text-[#34d399] font-bold text-xs">
                      <span className="material-symbols-outlined text-base">verified</span>
                      <span>AI Auto-Matched Rx in Vault</span>
                    </div>

                    <p className="text-xs text-[#3f4850] dark:text-slate-300 leading-relaxed">
                      Matching verified prescription <strong>#RX-992140</strong> (Dr. Sarah Jenkins, MD) for Alex Turner. No further doctor documentation required.
                    </p>

                    <div className="flex items-center justify-between p-2.5 bg-[#ffffff] dark:bg-slate-800 rounded-xl font-mono text-[11px] border border-[#059669]/20 dark:border-emerald-700">
                      <span className="text-[#131b2e] dark:text-white">CDSCO Vault Status:</span>
                      <span className="text-[#059669] dark:text-[#34d399] font-bold">PASSED VERIFICATION</span>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#f2f3ff] dark:bg-slate-800/80 text-center border border-[#bfc7d2]/20 dark:border-slate-700">
                    <span className="text-xs text-[#3f4850] dark:text-slate-400">
                      Need to use an alternate prescription?{' '}
                      <button
                        onClick={onManageRx}
                        className="text-[#006194] dark:text-[#38bdf8] font-bold hover:underline cursor-pointer"
                      >
                        Manage Wallet
                      </button>
                    </span>
                  </div>
                </div>
              )}

              {/* Step 3: Select Dispatch Speed (1-Hour Drone) */}
              {currentStep === 3 && (
                <div className="space-y-4">
                  <h4 className="text-sm font-bold text-[#131b2e] dark:text-white">
                    Step 3: Select Dispatch Speed
                  </h4>

                  <div className="space-y-3">
                    <div
                      onClick={() => setSelectedSpeed('drone')}
                      className={`p-4 rounded-2xl cursor-pointer space-y-2 border transition-all ${
                        selectedSpeed === 'drone'
                          ? 'bg-[#cce5ff]/30 dark:bg-sky-950/60 border-[#006194] dark:border-[#38bdf8] ring-2 ring-[#006194]'
                          : 'bg-[#faf8ff] dark:bg-slate-800/40 border-[#bfc7d2]/30 dark:border-slate-700 opacity-70'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-[#006194] dark:text-[#38bdf8] text-xl">
                            flight_takeoff
                          </span>
                          <strong className="text-xs text-[#131b2e] dark:text-white">
                            SOLARIS Autonomous Drone AirDrop
                          </strong>
                        </div>
                        <span className="px-2 py-0.5 rounded-full bg-[#006194] dark:bg-[#0284c7] text-white font-mono text-[10px] font-bold">
                          45-60 MIN
                        </span>
                      </div>
                      <p className="text-xs text-[#3f4850] dark:text-slate-400">
                        Autonomous hexacopter flight via Corridor 04. Continuous 2°C - 8°C payload climate monitoring.
                      </p>
                      <div className="font-mono text-[11px] text-[#006947] dark:text-[#4edea3] font-bold">
                        $0.00 Promo Delivery
                      </div>
                    </div>

                    <div
                      onClick={() => setSelectedSpeed('ground')}
                      className={`p-4 rounded-2xl cursor-pointer space-y-1 border transition-all ${
                        selectedSpeed === 'ground'
                          ? 'bg-[#f2f3ff] dark:bg-slate-800 border-[#006194] dark:border-[#38bdf8]'
                          : 'bg-[#faf8ff] dark:bg-slate-800/40 border-[#bfc7d2]/30 dark:border-slate-700 opacity-50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#131b2e] dark:text-white">
                          Standard Ground Courier Van
                        </span>
                        <span className="font-mono text-[10px] text-[#707881] dark:text-slate-400">2-4 HOURS</span>
                      </div>
                      <p className="text-xs text-[#3f4850] dark:text-slate-400">Standard road congestion delivery.</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Confirm & Dispatch */}
              {currentStep === 4 && (
                <div className="space-y-4">
                  <h4 className="text-sm font-bold text-[#131b2e] dark:text-white">
                    Step 4: Confirm &amp; Dispatch Drone
                  </h4>

                  <div className="space-y-3">
                    <button
                      onClick={handleExecuteOrder}
                      className="w-full py-3.5 px-4 rounded-xl bg-[#020617] dark:bg-black hover:bg-black text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer border border-transparent dark:border-slate-700"
                    >
                      <span className="material-symbols-outlined text-base">payments</span>
                      <span>1-Click Apple Pay / Instant UPI (${subtotal.toFixed(2)})</span>
                    </button>

                    <button
                      onClick={handleExecuteOrder}
                      className="w-full py-3.5 px-4 rounded-xl bg-[#eaedff] dark:bg-slate-800 hover:bg-[#dae2fd] dark:hover:bg-slate-700 text-[#131b2e] dark:text-white text-xs font-bold flex items-center justify-center gap-2 border border-[#bfc7d2]/30 dark:border-slate-700 transition-all cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-base">credit_card</span>
                      <span>Credit Card ending in •••• 4092</span>
                    </button>
                  </div>

                  <p className="text-xs text-center text-[#707881] dark:text-slate-400 leading-relaxed">
                    Tapping either payment immediately seals the payload and initiates the SOLARIS-07 drone launch sequence for 1-hour delivery.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Drawer Bottom Action Controller */}
        <div className="p-4 sm:p-5 bg-[#f2f3ff] dark:bg-slate-800/80 border-t border-[#bfc7d2]/30 dark:border-slate-700 flex flex-col gap-2 shrink-0">
          {!isWizard ? (
            <button
              disabled={cart.length === 0}
              onClick={handleStartCheckout}
              className={`w-full py-3 rounded-xl text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer ${
                cart.length === 0
                  ? 'bg-gray-400 dark:bg-slate-700 cursor-not-allowed opacity-60'
                  : 'bg-[#006194] dark:bg-[#0284c7] hover:bg-[#007bb9] dark:hover:bg-[#0369a1]'
              }`}
            >
              <span>Proceed to SOLARIS Checkout</span>
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </button>
          ) : (
            <div className="flex items-center justify-between gap-3">
              <button
                onClick={handlePrevStep}
                className="px-4 py-2.5 rounded-xl bg-[#eaedff] dark:bg-slate-700 text-[#131b2e] dark:text-white text-xs font-semibold hover:bg-[#dae2fd] dark:hover:bg-slate-600 cursor-pointer"
              >
                Back
              </button>

              {currentStep < 4 ? (
                <button
                  onClick={handleNextStep}
                  className="flex-1 py-2.5 rounded-xl bg-[#006194] dark:bg-[#0284c7] hover:bg-[#007bb9] dark:hover:bg-[#0369a1] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md cursor-pointer"
                >
                  <span>Next Step</span>
                  <span className="material-symbols-outlined text-base">arrow_forward</span>
                </button>
              ) : (
                <button
                  onClick={handleExecuteOrder}
                  className="flex-1 py-2.5 rounded-xl bg-[#006947] hover:bg-[#00855b] dark:bg-[#059669] dark:hover:bg-[#047857] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md cursor-pointer"
                >
                  <span className="material-symbols-outlined text-base">flight_takeoff</span>
                  <span>LAUNCH SOLARIS DRONE</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
