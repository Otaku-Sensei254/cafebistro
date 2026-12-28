import { useState, useEffect, useRef, useCallback } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Check } from 'lucide-react';
import Lenis from 'lenis';
import LoadingScreen from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { Cart } from './components/Cart';
import Footer from './components/Footer';
import Home from './pages/Home';
import Menu from './pages/Menu';
import OurStory from './pages/OurStory';
import Gallery from './pages/Gallery';
import Reservations from './pages/Reservations';
import OrderOnline from './pages/OrderOnline';
import OurTeam from './pages/OurTeam';
import Contact from './pages/Contact';
import Careers from './pages/Careers';
import './App.css';

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [showLoader, setShowLoader] = useState(true);
  const [cartItems, setCartItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);
  const lenisRef = useRef(null);
  const location = useLocation();

  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setIsLoaded(true), 950);
    const removeTimer = setTimeout(() => setShowLoader(false), 1550);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;

    let rafId = 0;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.pathname]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = useCallback((message) => {
    setToast(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 2200);
  }, []);

  const addToCart = useCallback(
    (item) => {
      setCartItems((prev) => {
        const existing = prev.find((i) => i.id === item.id);
        if (existing) {
          return prev.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i));
        }
        return [...prev, { ...item, qty: 1 }];
      });
      showToast(`Added ${item.name} to cart`);
    },
    [showToast]
  );

  const updateQty = useCallback((id, delta) => {
    setCartItems((prev) => {
      const item = prev.find((i) => i.id === id);
      if (!item) return prev;
      const newQty = item.qty + delta;
      if (newQty <= 0) return prev.filter((i) => i.id !== id);
      return prev.map((i) => (i.id === id ? { ...i, qty: newQty } : i));
    });
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  return (
    <div className="app">
      {showLoader && <LoadingScreen hidden={isLoaded} />}
      <Navbar
        cartCount={cartCount}
        onCartToggle={() => setCartOpen((o) => !o)}
      />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home addToCart={addToCart} />} />
          <Route path="/menu" element={<Menu addToCart={addToCart} />} />
          <Route path="/our-story" element={<OurStory />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/reservations" element={<Reservations />} />
          <Route
            path="/order-online"
            element={
              <OrderOnline
                addToCart={addToCart}
                cartCount={cartCount}
                onCartToggle={() => setCartOpen(true)}
              />
            }
          />
          <Route path="/our-team" element={<OurTeam />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/careers" element={<Careers />} />
        </Routes>
      </main>
      {cartOpen && (
        <Cart
          items={cartItems}
          onRemove={updateQty}
          onClear={clearCart}
          onClose={() => setCartOpen(false)}
        />
      )}
      {toast && (
        <div className="toast-banner" role="status" aria-live="polite">
          <Check size={16} strokeWidth={2.5} />
          <span>{toast}</span>
        </div>
      )}
      <Footer />
    </div>
  );
}
