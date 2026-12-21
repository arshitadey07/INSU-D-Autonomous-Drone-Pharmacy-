/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import {
  INITIAL_PRODUCTS,
  INITIAL_PRESCRIPTIONS,
  INITIAL_ORDERS,
  NOTIFICATIONS_FEED,
  Product,
  Prescription,
  OrderItem,
} from './data/mockData';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { MarketplaceView } from './components/MarketplaceView';
import { DroneRadarView } from './components/DroneRadarView';
import { RxWalletView } from './components/RxWalletView';
import { OrderHistoryView } from './components/OrderHistoryView';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer, CartItemType } from './components/CartDrawer';
import { NotificationDrawer } from './components/NotificationDrawer';
import { RxUploadModal } from './components/RxUploadModal';
import { InvoiceModal } from './components/InvoiceModal';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';

export default function App() {
  // Theme State (Light & Dark)
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('insu_theme');
      if (saved) return saved === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('insu_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('insu_theme', 'light');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode((prev) => !prev);

  const [currentView, setCurrentView] = useState<'market' | 'telemetry' | 'prescriptions' | 'orders'>('market');
  const [products] = useState<Product[]>(INITIAL_PRODUCTS);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>(INITIAL_PRESCRIPTIONS);
  const [orders, setOrders] = useState<OrderItem[]>(INITIAL_ORDERS);
  const [notifications, setNotifications] = useState(NOTIFICATIONS_FEED);

  // Cart initialized with 2 items to match default $42.70
  const [cart, setCart] = useState<CartItemType[]>([
    { product: INITIAL_PRODUCTS[0], quantity: 1 },
    { product: INITIAL_PRODUCTS[1], quantity: 1 },
  ]);

  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedOrderForInvoice, setSelectedOrderForInvoice] = useState<OrderItem | null>(null);

  // Drawers and Modals
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isUploadRxOpen, setIsUploadRxOpen] = useState(false);
  const [hasActiveFlight, setHasActiveFlight] = useState(false);
  const [unreadNotifications, setUnreadNotifications] = useState(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 3200);
  };

  // Cart Calculations
  const cartCount = cart.reduce((acc, curr) => acc + curr.quantity, 0);
  const cartTotal = cart.reduce((acc, curr) => acc + curr.product.price * curr.quantity, 0);

  const handleAddToCart = (product: Product, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId) {
            const nextQty = item.quantity + delta;
            return nextQty > 0 ? { ...item, quantity: nextQty } : null;
          }
          return item;
        })
        .filter((item): item is CartItemType => item !== null)
    );
  };

  const handleInstantDispatch = (product: Product, quantity = 1) => {
    handleAddToCart(product, quantity);
    setIsCartOpen(true);
  };

  const handleCheckoutComplete = () => {
    const newMissionId = `SOL-${Math.floor(8000 + Math.random() * 999)}-DK`;
    const newOrder: OrderItem = {
      id: `ORD-${Math.floor(8000 + Math.random() * 999)}`,
      flightMission: newMissionId,
      status: 'In-Flight',
      orderDate: 'Just now',
      items: cart.map((i) => ({
        name: i.product.name,
        qty: i.quantity,
        price: i.product.price,
      })),
      total: cartTotal,
      tempRecord: '4.2°C Continuous',
      flightTimeMin: 48,
      landingBeacon: 'SkyPad Balcony #402',
      doctorApproved: 'Dr. Sarah Jenkins, MD',
    };

    setOrders((prev) => [newOrder, ...prev]);
    setHasActiveFlight(true);
    setIsCartOpen(false);

    // Add mission notification
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        title: `${newMissionId} Dispatched`,
        detail: `Flight mission launched from SkyHub 02. Hexacopter ascending to 85m AGL with cryo container active. ETA under 1 hour.`,
        time: 'Just now',
        type: 'flight',
      },
      ...prev,
    ]);
    setUnreadNotifications(true);

    showToast('Payment Authorized & Cold-Cube Sealed! Launching SOLARIS-07...');
    setCurrentView('telemetry');
  };

  const handleEmergencySOS = () => {
    setActiveCategory('Emergency Priority');
    setCurrentView('market');
    showToast('Rapid Drone SOS Protocol Activated! Showing emergency medications.');
    const el = document.getElementById('catalog-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleQuickRefill = (medName: string) => {
    const found = products.find((p) => p.name.includes(medName) || medName.includes(p.name));
    if (found) {
      handleAddToCart(found, 1);
      setIsCartOpen(true);
      showToast(`Added ${found.name} to dispatch cart.`);
    }
  };

  return (
    <div className="min-h-screen bg-[#faf8ff] dark:bg-[#0b1120] text-[#131b2e] dark:text-slate-100 flex flex-col justify-between transition-colors duration-200">
      {/* Fixed Header */}
      <Header
        currentView={currentView}
        onSwitchView={setCurrentView}
        cartCount={cartCount}
        cartTotal={cartTotal}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenNotifications={() => {
          setIsNotificationsOpen(true);
          setUnreadNotifications(false);
        }}
        onOpenUploadRx={() => setIsUploadRxOpen(true)}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        hasActiveFlight={hasActiveFlight}
        unreadNotifications={unreadNotifications}
        isDarkMode={isDarkMode}
        onToggleDarkMode={toggleDarkMode}
      />

      {/* Main Views Container (padded for header) */}
      <main className="w-full pt-28 flex-1 bg-[#f8fafc] dark:bg-[#0b1120] transition-colors duration-200">
        {/* Marketplace View */}
        {currentView === 'market' && (
          <div className="flex flex-col w-full">
            <HeroBanner
              onEmergencySOS={handleEmergencySOS}
              onExploreCatalog={() => {
                const el = document.getElementById('catalog-section');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            />
            <div id="catalog-section">
              <MarketplaceView
                products={products}
                activeCategory={activeCategory}
                onSelectCategory={setActiveCategory}
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                onOpenProductDetail={setSelectedProduct}
                onAddToCart={handleAddToCart}
                onToast={showToast}
              />
            </div>
          </div>
        )}

        {/* Live Drone Radar View */}
        {currentView === 'telemetry' && (
          <DroneRadarView
            onBackToStore={() => setCurrentView('market')}
            onOpenInvoice={() => setSelectedOrderForInvoice(orders[0])}
            onToast={showToast}
          />
        )}

        {/* Rx Wallet View */}
        {currentView === 'prescriptions' && (
          <RxWalletView
            prescriptions={prescriptions}
            onOpenUpload={() => setIsUploadRxOpen(true)}
            onQuickRefill={handleQuickRefill}
            onEmergencySOS={handleEmergencySOS}
          />
        )}

        {/* Order History View */}
        {currentView === 'orders' && (
          <OrderHistoryView
            orders={orders}
            onOpenInvoice={setSelectedOrderForInvoice}
            onTrackRadar={() => setCurrentView('telemetry')}
          />
        )}
      </main>

      {/* Footer */}
      <Footer
        onTrackOrder={() => setCurrentView('telemetry')}
        onEmergencyClick={handleEmergencySOS}
      />

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={(p, qty) => {
          handleAddToCart(p, qty);
          showToast(`Added ${qty}x ${p.name} to cart`);
        }}
        onInstantDispatch={(p, qty) => {
          handleInstantDispatch(p, qty);
        }}
      />

      {/* Cart & 4-Step Checkout Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onCheckoutComplete={handleCheckoutComplete}
        onManageRx={() => {
          setIsCartOpen(false);
          setCurrentView('prescriptions');
        }}
      />

      {/* Telemetry Notifications Drawer */}
      <NotificationDrawer
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
        notifications={notifications}
        onClear={() => {
          setNotifications([]);
          showToast('All notifications cleared');
        }}
      />

      {/* Rx Upload Modal */}
      <RxUploadModal
        isOpen={isUploadRxOpen}
        onClose={() => setIsUploadRxOpen(false)}
        onAddPrescription={(newRx) => {
          setPrescriptions((prev) => [newRx, ...prev]);
        }}
        onToast={showToast}
      />

      {/* Tax Invoice & Manifest Modal */}
      <InvoiceModal
        isOpen={!!selectedOrderForInvoice}
        onClose={() => setSelectedOrderForInvoice(null)}
        order={selectedOrderForInvoice}
      />

      {/* Global Interactive Toast */}
      <Toast message={toastMessage} />
    </div>
  );
}
