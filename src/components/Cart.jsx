import { useEffect, useState } from 'react';
import { X, CheckCircle, ArrowLeft, ShoppingBag, Minus, Plus, MapPin, Clock, CreditCard } from 'lucide-react';
import { BUSINESS } from '../data/menuData';
import SlideCommit from './SlideCommit';
import './Cart.css';

const makeOrderId = () => Math.floor(1000 + Math.random() * 9000);

export function Cart({ items, onRemove, onClear, onClose }) {
  const [checkoutStep, setCheckoutStep] = useState('cart');
  const [orderId, setOrderId] = useState(makeOrderId);
  const [paymentMethod, setPaymentMethod] = useState('mpesa');
  const [confirmedTotal, setConfirmedTotal] = useState(0);
  const [confirmedCount, setConfirmedCount] = useState(0);
  const [deliveryNote, setDeliveryNote] = useState('');

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const totalItems = items.reduce((sum, item) => sum + item.qty, 0);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  const handleConfirmOrder = () => {
    if (items.length === 0) {
      return Promise.reject(new Error('Cart is empty'));
    }
    const nextTotal = subtotal;
    const nextCount = totalItems;
    const nextId = makeOrderId();
    return new Promise((resolve) => {
      setTimeout(() => {
        setConfirmedTotal(nextTotal);
        setConfirmedCount(nextCount);
        setOrderId(nextId);
        resolve();
      }, 900);
    });
  };

  const handleOrderDone = () => {
    setTimeout(() => {
      setCheckoutStep('confirmed');
      onClear?.();
    }, 650);
  };

  const handleReset = () => {
    setCheckoutStep('cart');
    setDeliveryNote('');
    onClose();
  };

  return (
    <div className="cart-overlay" onClick={onClose}>
      <div className="cart-panel" role="dialog" aria-modal="true" aria-label="Order Cart" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <div className="cart-header-title">
            {checkoutStep === 'checkout' && (
              <button
                type="button"
                className="back-button"
                onClick={() => setCheckoutStep('cart')}
                aria-label="Back to cart"
              >
                <ArrowLeft size={18} strokeWidth={2.2} />
              </button>
            )}
            <h2>
              {checkoutStep === 'cart'
                ? 'Order Cart'
                : checkoutStep === 'checkout'
                  ? 'Confirm Order'
                  : 'Order Receipt'}
            </h2>
          </div>
          <button type="button" className="close-button" onClick={onClose} aria-label="Close cart">
            <X size={20} strokeWidth={2.2} />
          </button>
        </div>

        {checkoutStep === 'cart' && (
          <div className="cart-body">
            {items.length === 0 ? (
              <div className="empty-cart">
                <div className="empty-icon">
                  <ShoppingBag size={28} strokeWidth={1.7} />
                </div>
                <p>Your cart is empty</p>
                <p className="empty-hint">Browse the menu and add your favourites to start an order.</p>
                <button type="button" className="btn-outline empty-cta" onClick={onClose}>
                  Keep Browsing
                </button>
              </div>
            ) : (
              <div className="cart-items-wrapper">
                <div className="cart-items">
                  {items.map((item) => (
                    <div key={item.id} className="cart-item">
                      <div className="cart-item-info">
                        <span className="cart-item-name">{item.name}</span>
                        <span className="cart-item-price">
                          KES {item.price.toLocaleString()} each
                        </span>
                      </div>
                      <div className="cart-item-controls">
                        <button
                          type="button"
                          className="qty-btn"
                          onClick={() => onRemove(item.id, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          <Minus size={14} strokeWidth={2.5} />
                        </button>
                        <span className="qty-value">{item.qty}</span>
                        <button
                          type="button"
                          className="qty-btn"
                          onClick={() => onRemove(item.id, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          <Plus size={14} strokeWidth={2.5} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="cart-summary">
                  <div className="summary-row">
                    <span>Subtotal ({totalItems} item{totalItems !== 1 ? 's' : ''})</span>
                    <span>KES {subtotal.toLocaleString()}</span>
                  </div>
                  <div className="summary-row delivery">
                    <span>Delivery fee</span>
                    <span>Free (demo)</span>
                  </div>
                  <div className="summary-row total">
                    <span>Total</span>
                    <span>KES {subtotal.toLocaleString()}</span>
                  </div>

                  <button
                    type="button"
                    className="checkout-btn"
                    onClick={() => setCheckoutStep('checkout')}
                  >
                    Proceed to Checkout
                  </button>

                  <p className="payment-note">
                    Payments are simulated in this demo. M-Pesa is shown as the default option.
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        {checkoutStep === 'checkout' && (
          <div className="cart-body">
            <div className="checkout-form">
              <div className="checkout-total-banner">
                <div>
                  <span className="total-label">Order Total</span>
                  <span className="total-items">
                    {totalItems} item{totalItems !== 1 ? 's' : ''}
                  </span>
                </div>
                <strong className="total-amount">KES {subtotal.toLocaleString()}</strong>
              </div>

              <div className="checkout-detail-row">
                <MapPin size={16} strokeWidth={2} />
                <div>
                  <span className="detail-label">Collection / Delivery</span>
                  <span className="detail-value">{BUSINESS.location}</span>
                </div>
              </div>

              <div className="checkout-detail-row">
                <Clock size={16} strokeWidth={2} />
                <div>
                  <span className="detail-label">Opening Hours</span>
                  <span className="detail-value">{BUSINESS.hours}</span>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="payment-method">
                  <CreditCard size={14} strokeWidth={2} style={{ verticalAlign: '-2px', marginRight: 6 }} />
                  Payment Method
                </label>
                <select
                  id="payment-method"
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                >
                  <option value="mpesa">M-Pesa (simulated)</option>
                  <option value="cash">Cash on Delivery / Pickup</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="delivery-note">Order Note (optional)</label>
                <input
                  id="delivery-note"
                  type="text"
                  value={deliveryNote}
                  onChange={(e) => setDeliveryNote(e.target.value)}
                  placeholder="No onions, extra napkins, etc."
                />
              </div>

              <div className="slide-commit-wrap">
                <SlideCommit
                  label="Slide to place order"
                  doneLabel="Order placed"
                  errorLabel="Order failed"
                  onConfirm={handleConfirmOrder}
                  onDone={handleOrderDone}
                  trackColor="#2f2218"
                  handleColor="#faf8f5"
                  successColor="#3d7a23"
                  dangerColor="#c94038"
                  width="100%"
                  height={56}
                  radius={28}
                  holdMs={1200}
                />
                <p className="slide-hint">
                  Drag the handle all the way right to confirm ({paymentMethod === 'mpesa' ? 'M-Pesa demo' : 'Cash'}).
                </p>
              </div>
            </div>
          </div>
        )}

        {checkoutStep === 'confirmed' && (
          <div className="cart-body">
            <div className="confirmation">
              <div className="success-circle">
                <CheckCircle size={40} strokeWidth={2.2} className="success-icon" />
              </div>
              <h3>Order Placed!</h3>
              <p>Thank you for ordering with Cafe Bistro. Our kitchen is preparing your items.</p>
              <div className="receipt-card">
                <div className="receipt-row">
                  <span>Order ID</span>
                  <strong className="order-id">#CB{orderId}</strong>
                </div>
                <div className="receipt-row">
                  <span>Items</span>
                  <strong>{confirmedCount}</strong>
                </div>
                <div className="receipt-row">
                  <span>Total</span>
                  <strong>KES {confirmedTotal.toLocaleString()}</strong>
                </div>
                <div className="receipt-row">
                  <span>Payment</span>
                  <strong>{paymentMethod === 'mpesa' ? 'M-Pesa (simulated)' : 'Cash'}</strong>
                </div>
              </div>
              <button type="button" className="new-order-btn" onClick={handleReset}>
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Cart;
