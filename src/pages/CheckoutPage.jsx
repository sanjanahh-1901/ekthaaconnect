import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft, MapPin, CreditCard, CheckCircle2,
  Truck, Phone, Home, ChevronRight, ShoppingBag
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import { useOrders } from '../context/OrdersContext';

const STEPS = ['Delivery', 'Payment', 'Confirm'];

const PAYMENT_METHODS = [
  { id: 'cod',  label: 'Cash on Delivery', icon: Truck,      desc: 'Pay when your order arrives' },
  { id: 'upi',  label: 'UPI',              icon: Phone,      desc: 'GPay, PhonePe, Paytm, BHIM' },
  { id: 'card', label: 'Card',             icon: CreditCard, desc: 'Debit / Credit card' },
];

export default function CheckoutPage() {
  const { darkMode } = useTheme();
  const { items, totalCount, totalPrice, clearCart } = useCart();
  const { placeOrder } = useOrders();
  const navigate = useNavigate();

  const [step, setStep] = useState(0);
  const [address, setAddress] = useState({ name: '', phone: '', line1: '', city: '', pincode: '' });
  const [payment, setPayment] = useState('cod');
  const [upi, setUpi] = useState('');
  const [errors, setErrors] = useState({});
  const [orderNo, setOrderNo] = useState('');

  const bg = darkMode ? 'bg-slate-900' : 'bg-slate-50';
  const card = darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-100 shadow-sm';
  const text = darkMode ? 'text-white' : 'text-gray-900';
  const sub = darkMode ? 'text-slate-400' : 'text-gray-500';
  const inputCls = `w-full px-4 py-3 rounded-xl border text-sm outline-none transition focus:ring-2 focus:ring-indigo-400 ${
    darkMode ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-400' : 'bg-gray-50 border-gray-200 text-gray-800'
  }`;

  if (items.length === 0 && step < 2) {
    return (
      <div className={`min-h-screen flex flex-col items-center justify-center gap-4 ${bg}`}>
        <ShoppingBag className={`w-16 h-16 ${darkMode ? 'text-slate-600' : 'text-gray-300'}`} />
        <p className={`text-lg font-bold ${text}`}>Your cart is empty</p>
        <button onClick={() => navigate('/')} className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-semibold">
          Browse Businesses
        </button>
      </div>
    );
  }

  /* ── Validation ─────────────────────────── */
  const validateAddress = () => {
    const e = {};
    if (!address.name.trim())    e.name    = 'Name is required';
    if (!/^\d{10}$/.test(address.phone)) e.phone = 'Enter a valid 10-digit phone';
    if (!address.line1.trim())   e.line1   = 'Address is required';
    if (!address.city.trim())    e.city    = 'City is required';
    if (!/^\d{6}$/.test(address.pincode)) e.pincode = 'Enter a valid 6-digit pincode';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validatePayment = () => {
    if (payment === 'upi' && !upi.trim()) {
      setErrors({ upi: 'Enter your UPI ID' });
      return false;
    }
    setErrors({});
    return true;
  };

  const next = () => {
    if (step === 0 && !validateAddress()) return;
    if (step === 1 && !validatePayment()) {
      return;
    } else if (step === 1) {
      // Save order before moving to confirmation screen
      const no = placeOrder({
        items,
        totalPrice,
        address,
        payment,
        upiId: upi || null,
      });
      setOrderNo(no);
      clearCart();
    }
    if (step === 2) { navigate('/'); return; }
    setStep(s => s + 1);
  };

  /* ── Address field helper (returns JSX, NOT a component, to avoid focus loss) ── */
  const renderField = (name, label, placeholder, type = 'text', half = false) => (
    <div className={half ? 'flex-1' : 'w-full'} key={name}>
      <label className={`block text-xs font-semibold mb-1.5 ${sub}`}>{label}</label>
      <input
        type={type}
        value={address[name] ?? ''}
        onChange={e => setAddress(p => ({ ...p, [name]: e.target.value }))}
        placeholder={placeholder}
        className={`${inputCls} ${errors[name] ? 'border-red-400 focus:ring-red-300' : ''}`}
      />
      {errors[name] && <p className="text-red-500 text-xs mt-1">{errors[name]}</p>}
    </div>
  );

  return (
    <div className={`min-h-screen ${bg} pt-8 pb-16`}>
      <div className="max-w-2xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <button onClick={() => step === 0 ? navigate(-1) : setStep(s => s - 1)}
            className={`p-2.5 rounded-xl border transition ${darkMode ? 'bg-slate-800 border-slate-700 text-white hover:border-indigo-400' : 'bg-white border-gray-200 hover:border-indigo-400'}`}>
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className={`text-xl font-extrabold ${text}`}>Checkout</h1>
            <p className={`text-xs ${sub}`}>{totalCount} item{totalCount !== 1 ? 's' : ''} · ₹{totalPrice.toLocaleString('en-IN')}</p>
          </div>
        </div>

        {/* Step indicators */}
        <div className="flex items-center gap-2 mb-8">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center gap-2 flex-1 last:flex-none">
              <div className={`flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold transition-all ${
                i < step ? 'bg-green-500 text-white' : i === step ? 'bg-indigo-600 text-white' : darkMode ? 'bg-slate-700 text-slate-400' : 'bg-gray-200 text-gray-400'
              }`}>
                {i < step ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
              </div>
              <span className={`text-xs font-semibold hidden sm:block ${i === step ? 'text-indigo-500' : sub}`}>{s}</span>
              {i < STEPS.length - 1 && <div className={`flex-1 h-0.5 ml-1 ${i < step ? 'bg-green-400' : darkMode ? 'bg-slate-700' : 'bg-gray-200'}`} />}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {/* ── STEP 0: Delivery address ── */}
          {step === 0 && (
            <motion.div key="addr" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.25 }}>
              <div className={`rounded-2xl border p-6 space-y-4 ${card}`}>
                <h2 className={`text-base font-bold flex items-center gap-2 ${text}`}>
                  <Home className="w-4 h-4 text-indigo-500" /> Delivery Address
                </h2>
                <div className="flex gap-3">
                  {renderField('name',  'Full Name',    'Ravi Kumar',  'text', true)}
                  {renderField('phone', 'Phone Number', '9876543210',  'tel',  true)}
                </div>
                {renderField('line1',   'Address Line', 'Flat / Building / Street')}
                <div className="flex gap-3">
                  {renderField('city',    'City',    'Bangalore', 'text', true)}
                  {renderField('pincode', 'Pincode', '560001',    'tel',  true)}
                </div>
              </div>
            </motion.div>
          )}

          {/* ── STEP 1: Payment ── */}
          {step === 1 && (
            <motion.div key="pay" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.25 }}>
              <div className={`rounded-2xl border p-6 space-y-3 ${card}`}>
                <h2 className={`text-base font-bold flex items-center gap-2 mb-2 ${text}`}>
                  <CreditCard className="w-4 h-4 text-indigo-500" /> Payment Method
                </h2>
                {PAYMENT_METHODS.map(m => (
                  <button key={m.id} onClick={() => { setPayment(m.id); setErrors({}); }}
                    className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all text-left ${
                      payment === m.id
                        ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950'
                        : darkMode ? 'border-slate-700 hover:border-slate-500' : 'border-gray-200 hover:border-indigo-300'
                    }`}>
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${payment === m.id ? 'bg-indigo-100' : darkMode ? 'bg-slate-700' : 'bg-gray-100'}`}>
                      <m.icon className={`w-5 h-5 ${payment === m.id ? 'text-indigo-600' : sub}`} />
                    </div>
                    <div className="flex-1">
                      <p className={`text-sm font-semibold ${payment === m.id ? 'text-indigo-600' : text}`}>{m.label}</p>
                      <p className={`text-xs ${sub}`}>{m.desc}</p>
                    </div>
                    <div className={`w-4 h-4 rounded-full border-2 ${payment === m.id ? 'border-indigo-600 bg-indigo-600' : darkMode ? 'border-slate-600' : 'border-gray-300'}`} />
                  </button>
                ))}

                {payment === 'upi' && (
                  <div className="pt-2">
                    <label className={`block text-xs font-semibold mb-1.5 ${sub}`}>UPI ID</label>
                    <input value={upi} onChange={e => setUpi(e.target.value)}
                      placeholder="yourname@upi"
                      className={`${inputCls} ${errors.upi ? 'border-red-400' : ''}`} />
                    {errors.upi && <p className="text-red-500 text-xs mt-1">{errors.upi}</p>}
                  </div>
                )}

                {payment === 'card' && (
                  <div className="pt-2 space-y-3">
                    <div>
                      <label className={`block text-xs font-semibold mb-1.5 ${sub}`}>Card Number</label>
                      <input placeholder="1234 5678 9012 3456" className={inputCls} />
                    </div>
                    <div className="flex gap-3">
                      <div className="flex-1">
                        <label className={`block text-xs font-semibold mb-1.5 ${sub}`}>Expiry</label>
                        <input placeholder="MM/YY" className={inputCls} />
                      </div>
                      <div className="flex-1">
                        <label className={`block text-xs font-semibold mb-1.5 ${sub}`}>CVV</label>
                        <input placeholder="•••" type="password" className={inputCls} />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Order summary */}
              <div className={`rounded-2xl border p-5 mt-4 ${card}`}>
                <h3 className={`text-sm font-bold mb-3 ${text}`}>Order Summary</h3>
                <div className="space-y-2 mb-3">
                  {items.map(i => (
                    <div key={`${i.businessId}-${i.productId}`} className="flex justify-between text-sm">
                      <span className={`truncate max-w-[70%] ${sub}`}>{i.name} × {i.qty}</span>
                      <span className={`font-semibold ${text}`}>₹{(i.price * i.qty).toLocaleString('en-IN')}</span>
                    </div>
                  ))}
                </div>
                <div className={`flex justify-between text-xs ${sub} mb-1`}>
                  <span>Delivery</span><span className="text-green-500 font-semibold">Free</span>
                </div>
                <div className={`flex justify-between font-bold text-base pt-2 border-t ${text} ${darkMode ? 'border-slate-700' : 'border-gray-100'}`}>
                  <span>Total</span>
                  <span className="text-indigo-600">₹{totalPrice.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </motion.div>
          )}

          {/* ── STEP 2: Success ── */}
          {step === 2 && (
            <motion.div key="done" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.35 }}
              className={`rounded-2xl border p-8 text-center ${card}`}>
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.15, type: 'spring', stiffness: 200 }}
                className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-5">
                <CheckCircle2 className="w-10 h-10 text-green-500" />
              </motion.div>
              <h2 className={`text-2xl font-extrabold mb-2 ${text}`}>Order Placed! 🎉</h2>
              <p className={`text-sm mb-4 ${sub}`}>Your order has been confirmed and will be delivered soon.</p>

              <div className={`rounded-xl p-4 mb-6 text-left space-y-2 ${darkMode ? 'bg-slate-700' : 'bg-gray-50'}`}>
                <div className="flex justify-between text-sm">
                  <span className={sub}>Order ID</span>
                  <span className={`font-bold ${text}`}>#{orderNo}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className={sub}>Payment</span>
                  <span className={`font-bold ${text}`}>{PAYMENT_METHODS.find(m => m.id === payment)?.label}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className={sub}>Deliver to</span>
                  <span className={`font-bold ${text} text-right max-w-[60%]`}>{address.name}, {address.city}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className={sub}>Total Paid</span>
                  <span className="font-bold text-indigo-600">₹{totalPrice.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <p className={`text-xs mb-5 ${sub}`}>Estimated delivery: <strong>30–45 minutes</strong></p>

              {/* Quick link to order history */}
              <Link
                to="/orders"
                className={`inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-500 hover:text-indigo-600 transition-colors`}
              >
                View all orders →
              </Link>
            </motion.div>
          )}
        </AnimatePresence>

        {/* CTA button */}
        <motion.button
          onClick={next}
          whileTap={{ scale: 0.97 }}
          className="mt-6 w-full flex items-center justify-center gap-2 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold text-sm shadow-lg shadow-indigo-200 transition-all"
        >
          {step === 0 && <><MapPin className="w-4 h-4" /> Continue to Payment <ChevronRight className="w-4 h-4" /></>}
          {step === 1 && <><CreditCard className="w-4 h-4" /> Place Order · ₹{totalPrice.toLocaleString('en-IN')} <ChevronRight className="w-4 h-4" /></>}
          {step === 2 && <><Home className="w-4 h-4" /> Back to Home</>}
        </motion.button>
      </div>
    </div>
  );
}
