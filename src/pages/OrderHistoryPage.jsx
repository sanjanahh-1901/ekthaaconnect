import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft, PackageOpen, ChevronDown, ChevronUp,
  Clock, MapPin, CreditCard, Truck, Phone, ShoppingBag,
  CheckCircle2, Trash2
} from 'lucide-react';
import { useOrders } from '../context/OrdersContext';
import { useTheme } from '../context/ThemeContext';
import Footer from '../components/Footer';

/* ── Helpers ─────────────────────────────────────────── */
const PAYMENT_LABELS = {
  cod:  { label: 'Cash on Delivery', icon: Truck },
  upi:  { label: 'UPI',              icon: Phone },
  card: { label: 'Card',             icon: CreditCard },
};

const STATUS_STYLES = {
  Confirmed:  'bg-blue-100 text-blue-700',
  Processing: 'bg-amber-100 text-amber-700',
  Delivered:  'bg-green-100 text-green-700',
  Cancelled:  'bg-red-100 text-red-600',
};

function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit', hour12: true,
  });
}

/* ── Single order card ───────────────────────────────── */
function OrderCard({ order, index }) {
  const { darkMode } = useTheme();
  const [expanded, setExpanded] = useState(false);

  const PayIcon = PAYMENT_LABELS[order.payment]?.icon || CreditCard;
  const payLabel = PAYMENT_LABELS[order.payment]?.label || order.payment;

  const card = darkMode
    ? 'bg-slate-800 border-slate-700'
    : 'bg-white border-gray-100 shadow-sm';
  const text = darkMode ? 'text-white' : 'text-gray-900';
  const sub  = darkMode ? 'text-slate-400' : 'text-gray-500';
  const divider = darkMode ? 'border-slate-700' : 'border-gray-100';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06 }}
      className={`rounded-2xl border overflow-hidden ${card}`}
    >
      {/* Order header */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 flex-wrap">
          {/* Left – ID + date */}
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${STATUS_STYLES[order.status] || STATUS_STYLES.Confirmed}`}>
                {order.status}
              </span>
            </div>
            <p className={`font-extrabold text-base ${text}`}>#{order.id}</p>
            <p className={`text-xs mt-0.5 flex items-center gap-1 ${sub}`}>
              <Clock className="w-3 h-3" />
              {formatDate(order.placedAt)}
            </p>
          </div>

          {/* Right – total + items count */}
          <div className="text-right shrink-0">
            <p className="text-indigo-600 font-extrabold text-lg">
              ₹{order.totalPrice.toLocaleString('en-IN')}
            </p>
            <p className={`text-xs ${sub}`}>
              {order.items.reduce((s, i) => s + i.qty, 0)} item{order.items.reduce((s, i) => s + i.qty, 0) !== 1 ? 's' : ''}
            </p>
          </div>
        </div>

        {/* Quick info row */}
        <div className={`flex flex-wrap gap-4 mt-4 pt-4 border-t text-xs ${sub} ${divider}`}>
          <span className="flex items-center gap-1.5">
            <PayIcon className="w-3.5 h-3.5 text-indigo-400" />
            {payLabel}{order.upiId ? ` · ${order.upiId}` : ''}
          </span>
          <span className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-indigo-400" />
            {order.address.name}, {order.address.city} – {order.address.pincode}
          </span>
        </div>

        {/* Expand toggle */}
        <button
          onClick={() => setExpanded(p => !p)}
          className={`mt-4 w-full flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold border transition-colors ${
            darkMode
              ? 'border-slate-600 text-slate-400 hover:border-indigo-400 hover:text-indigo-400'
              : 'border-gray-200 text-gray-500 hover:border-indigo-300 hover:text-indigo-600'
          }`}
        >
          {expanded ? <><ChevronUp className="w-3.5 h-3.5" /> Hide items</> : <><ChevronDown className="w-3.5 h-3.5" /> View {order.items.length} item{order.items.length !== 1 ? 's' : ''}</>}
        </button>
      </div>

      {/* Expanded item list */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            key="items"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden"
          >
            <div className={`border-t ${divider} p-5 space-y-3`}>
              <p className={`text-xs font-bold mb-3 ${sub}`}>ORDER ITEMS</p>
              {order.items.map((item, i) => (
                <div key={`${item.businessId}-${item.productId}-${i}`}
                  className={`flex items-center gap-3 p-3 rounded-xl ${darkMode ? 'bg-slate-700/60' : 'bg-gray-50'}`}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-12 rounded-lg object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-semibold truncate ${text}`}>{item.name}</p>
                    <p className={`text-xs ${sub}`}>{item.businessName}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-indigo-600 font-bold text-sm">
                      ₹{(item.price * item.qty).toLocaleString('en-IN')}
                    </p>
                    <p className={`text-xs ${sub}`}>×{item.qty}</p>
                  </div>
                </div>
              ))}

              {/* Delivery address detail */}
              <div className={`mt-2 p-3 rounded-xl text-xs space-y-1 ${darkMode ? 'bg-slate-700/60' : 'bg-gray-50'}`}>
                <p className={`font-bold ${sub}`}>DELIVERY ADDRESS</p>
                <p className={text}>{order.address.name} · {order.address.phone}</p>
                <p className={sub}>{order.address.line1}, {order.address.city} – {order.address.pincode}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ── Page ─────────────────────────────────────────────── */
export default function OrderHistoryPage() {
  const { darkMode } = useTheme();
  const { orders, clearOrders } = useOrders();

  const bg   = darkMode ? 'bg-slate-900' : 'bg-slate-50';
  const text = darkMode ? 'text-white'   : 'text-gray-900';
  const sub  = darkMode ? 'text-slate-400' : 'text-gray-500';

  return (
    <div className={`min-h-screen ${bg}`}>
      <div className="max-w-2xl mx-auto px-4 sm:px-6 pt-24 pb-16">

        {/* Header */}
        <div className="flex items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className={`p-2.5 rounded-xl border transition-colors ${
                darkMode ? 'bg-slate-800 border-slate-700 text-white hover:border-indigo-400' : 'bg-white border-gray-200 hover:border-indigo-400'
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div>
              <h1 className={`text-2xl font-extrabold ${text}`}>Order History</h1>
              <p className={`text-sm ${sub}`}>
                {orders.length} order{orders.length !== 1 ? 's' : ''} placed
              </p>
            </div>
          </div>

          {orders.length > 0 && (
            <button
              onClick={() => { if (window.confirm('Clear all order history?')) clearOrders(); }}
              className={`flex items-center gap-1.5 text-xs px-3 py-2 rounded-xl border transition-colors ${
                darkMode
                  ? 'border-slate-700 text-slate-400 hover:border-red-400 hover:text-red-400'
                  : 'border-gray-200 text-gray-400 hover:border-red-400 hover:text-red-500'
              }`}
            >
              <Trash2 className="w-3.5 h-3.5" />
              Clear all
            </button>
          )}
        </div>

        {/* Empty state */}
        {orders.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-24 text-center"
          >
            <div className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-5 ${darkMode ? 'bg-slate-800' : 'bg-indigo-50'}`}>
              <PackageOpen className={`w-10 h-10 ${darkMode ? 'text-slate-600' : 'text-indigo-300'}`} />
            </div>
            <h2 className={`text-xl font-bold mb-2 ${text}`}>No orders yet</h2>
            <p className={`text-sm mb-6 max-w-xs ${sub}`}>
              Your completed orders will appear here once you checkout.
            </p>
            <Link
              to="/"
              className="flex items-center gap-2 px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-semibold transition-colors"
            >
              <ShoppingBag className="w-4 h-4" />
              Start Shopping
            </Link>
          </motion.div>
        ) : (
          <>
            {/* Summary bar */}
            <div className={`flex items-center gap-4 p-4 rounded-2xl border mb-6 ${
              darkMode ? 'bg-slate-800 border-slate-700' : 'bg-indigo-50 border-indigo-100'
            }`}>
              <CheckCircle2 className="w-8 h-8 text-indigo-500 shrink-0" />
              <div>
                <p className={`text-sm font-bold ${text}`}>
                  ₹{orders.reduce((s, o) => s + o.totalPrice, 0).toLocaleString('en-IN')} total spent
                </p>
                <p className={`text-xs ${sub}`}>
                  across {orders.length} order{orders.length !== 1 ? 's' : ''} ·{' '}
                  {orders.reduce((s, o) => s + o.items.reduce((a, i) => a + i.qty, 0), 0)} items
                </p>
              </div>
            </div>

            {/* Order list */}
            <div className="space-y-4">
              {orders.map((order, i) => (
                <OrderCard key={order.id} order={order} index={i} />
              ))}
            </div>
          </>
        )}
      </div>

      <Footer />
    </div>
  );
}
