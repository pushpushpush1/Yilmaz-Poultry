import React, { useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { DosageCalculatorModal } from './components/DosageCalculatorModal';
import { ConsultationModal } from './components/ConsultationModal';
import { OrderConfirmationModal } from './components/OrderConfirmationModal';
import { QuickViewModal } from './components/QuickViewModal';

import { HomeView } from './views/HomeView';
import { CatalogView } from './views/CatalogView';
import { ProductDetailView } from './views/ProductDetailView';
import { CheckoutView } from './views/CheckoutView';

import { PRODUCTS } from './data/pharmacyData';
import { CartItem, OrderDetails, Product } from './types/pharmacy';

export default function App() {
  // Default to 'home' to display the modern, high-end Alpha Care landing page with Lora typography & Navy Green palette
  const [currentView, setCurrentView] = useState<string>('home');
  const [selectedProductId, setSelectedProductId] = useState<string>(PRODUCTS[0].id);
  const [selectedCategory, setSelectedCategory] = useState<string>('All Poultry Medicine');

  // Cart state - clean initialization with no demo items
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  // Modal states
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isDosageCalculatorOpen, setIsDosageCalculatorOpen] = useState(false);
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [consultationType, setConsultationType] = useState<'vet-call' | 'wholesale'>('vet-call');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderDetails | null>(null);
  const [isOrderConfirmationOpen, setIsOrderConfirmationOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toastNotification, setToastNotification] = useState<string | null>(null);

  // Transient feedback toast
  const triggerToast = (msg: string) => {
    setToastNotification(msg);
    setTimeout(() => {
      setToastNotification(null);
    }, 3000);
  };

  // Navigation handler
  const handleNavigate = (view: string, productId?: string) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (productId) {
      setSelectedProductId(productId);
    }

    if (view === 'contact') {
      setConsultationType('vet-call');
      setIsConsultationOpen(true);
      return;
    }

    setCurrentView(view);
  };

  const handleSelectCategory = (category: string) => {
    setSelectedCategory(category);
    setCurrentView('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Cart operations
  const handleAddToCart = (product: Product, format: string, quantity: number) => {
    const variant = product.variants.find((v) => v.format === format) || product.variants[0];

    setCartItems((prevItems) => {
      const existingIndex = prevItems.findIndex(
        (item) => item.product.id === product.id && item.selectedVariant.format === variant.format
      );

      if (existingIndex > -1) {
        const next = [...prevItems];
        next[existingIndex] = {
          ...next[existingIndex],
          quantity: next[existingIndex].quantity + quantity,
        };
        return next;
      } else {
        return [...prevItems, { product, selectedVariant: variant, quantity }];
      }
    });

    triggerToast(`Added ${quantity}× ${product.name} to cart`);
  };

  const handleBuyNow = (product: Product, format?: string, quantity: number = 1) => {
    const selectedFormat = format || product.variants[0]?.format || '1000ml';
    handleAddToCart(product, selectedFormat, quantity);
    handleNavigate('checkout');
  };

  const handleUpdateQuantity = (productId: string, format: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveItem(productId, format);
      return;
    }
    setCartItems((prevItems) =>
      prevItems.map((item) => {
        if (item.product.id === productId && item.selectedVariant.format === format) {
          return { ...item, quantity: newQty };
        }
        return item;
      })
    );
  };

  const handleRemoveItem = (productId: string, format: string) => {
    setCartItems((prevItems) =>
      prevItems.filter(
        (item) => !(item.product.id === productId && item.selectedVariant.format === format)
      )
    );
  };

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    handleNavigate('checkout');
  };

  const handleOpenConsultation = (type: 'vet-call' | 'wholesale' = 'vet-call') => {
    setConsultationType(type);
    setIsConsultationOpen(true);
  };

  const handleOrderPlaced = (order: OrderDetails) => {
    setConfirmedOrder(order);
    setIsOrderConfirmationOpen(true);
    setCartItems([]);
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const totalCartPrice = cartItems.reduce(
    (sum, item) => sum + item.selectedVariant.price * item.quantity,
    0
  );

  const selectedProduct =
    PRODUCTS.find((p) => p.id === selectedProductId) || PRODUCTS[0];

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans text-[#1C2823] antialiased selection:bg-[#0F2D21] selection:text-white">
      {/* Toast Alert */}
      {toastNotification && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#0F2D21] text-white px-4 py-3 rounded-xl shadow-2xl border border-white/20 flex items-center gap-3 animate-in slide-in-from-bottom duration-200">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <p className="text-xs font-semibold">{toastNotification}</p>
        </div>
      )}

      {/* Main Header */}
      <Header
        currentView={currentView}
        onNavigate={handleNavigate}
        cartCount={totalCartCount}
        cartTotal={totalCartPrice}
        onOpenCart={() => setIsCartOpen(true)}
        products={PRODUCTS}
        onOpenConsultation={() => handleOpenConsultation('vet-call')}
        onOpenDosageCalculator={() => setIsDosageCalculatorOpen(true)}
        selectedCategory={selectedCategory}
        onSelectCategory={handleSelectCategory}
      />

      {/* Main Content View */}
      <main className="flex-1">
        {currentView === 'home' && (
          <HomeView
            products={PRODUCTS}
            onNavigate={handleNavigate}
            onAddToCart={handleAddToCart}
            onBuyNow={handleBuyNow}
            onOpenConsultation={handleOpenConsultation}
            onOpenDosageCalculator={() => setIsDosageCalculatorOpen(true)}
            onQuickView={(product) => setQuickViewProduct(product)}
          />
        )}

        {currentView === 'catalog' && (
          <CatalogView
            products={PRODUCTS}
            onNavigate={handleNavigate}
            onAddToCart={handleAddToCart}
            onBuyNow={handleBuyNow}
            onOpenConsultation={() => handleOpenConsultation('wholesale')}
            onOpenDosageCalculator={() => setIsDosageCalculatorOpen(true)}
            initialCategory={selectedCategory}
          />
        )}

        {currentView === 'product-detail' && (
          <ProductDetailView
            product={selectedProduct}
            allProducts={PRODUCTS}
            onNavigate={handleNavigate}
            onAddToCart={handleAddToCart}
            onProceedToCheckout={handleProceedToCheckout}
            onOpenConsultation={() => handleOpenConsultation('vet-call')}
          />
        )}

        {currentView === 'checkout' && (
          <CheckoutView
            cartItems={cartItems}
            onNavigate={handleNavigate}
            onOpenCart={() => setIsCartOpen(true)}
            onOrderPlaced={handleOrderPlaced}
          />
        )}
      </main>

      {/* Institutional Footer */}
      <Footer
        onNavigate={(view, cat) => {
          if (cat) {
            handleSelectCategory(cat);
          } else {
            handleNavigate(view);
          }
        }}
        onOpenConsultation={() => handleOpenConsultation('vet-call')}
        onOpenDosageCalculator={() => setIsDosageCalculatorOpen(true)}
      />

      {/* Slide-out Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onProceedToCheckout={handleProceedToCheckout}
      />

      {/* Quick View Modal */}
      <QuickViewModal
        product={quickViewProduct}
        isOpen={quickViewProduct !== null}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
        onNavigateToDetail={(productId) => handleNavigate('product-detail', productId)}
      />

      {/* Flock Water Medication Solver Modal */}
      <DosageCalculatorModal
        isOpen={isDosageCalculatorOpen}
        onClose={() => setIsDosageCalculatorOpen(false)}
        products={PRODUCTS}
        onAddToCart={handleAddToCart}
      />

      {/* Doctor On-Call & Wholesale Quote Modal */}
      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
        type={consultationType}
      />

      {/* Order Confirmation Modal */}
      <OrderConfirmationModal
        isOpen={isOrderConfirmationOpen}
        onClose={() => setIsOrderConfirmationOpen(false)}
        order={confirmedOrder}
      />
    </div>
  );
}

