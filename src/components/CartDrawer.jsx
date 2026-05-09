import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingCart, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';

export default function CartDrawer({ open, onClose }) {
  const navigate = useNavigate();
  const { items, removeItem, updateQty, clearCart, totalCount, totalPrice } = useCart();
  const { darkMode } = useTheme();

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Drawer panel */}
          <motion.div
            key="drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className={`fixed right-0 top-0 bottom-0 z-50 w-full max-w-sm flex flex-col shadow-2xl ${
              darkMode ? 'bg-slate-900 border-l border-slate-800' : 'bg-white border-l border-gray-100'
            }`}
          >
            {/* Header */}
            <div className={`flex items-center justify-between px-5 py-4 border-b ${darkMode ? 'border-slate-800' : 'border-gray-100'}`}>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                  <ShoppingCart className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className={`text-base font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    Your Cart
                  </h2>
                  <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>
                    {totalCount} item{totalCount !== 1 ? 's' : ''}
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className={`p-2 rounded-xl transition-colors ${darkMode ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-gray-100 text-gray-500'}`}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Items list */}
            <div className="flex-1 overflow-y-auto py-4 px-5 space-y-3">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center py-20">
                  <div className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-4 ${darkMode ? 'bg-slate-800' : 'bg-gray-100'}`}>
                    <ShoppingBag className={`w-10 h-10 ${darkMode ? 'text-slate-600' : 'text-gray-300'}`} />
                  </div>
                  <h3 className={`font-bold text-base mb-1 ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>
                    Your cart is empty
                  </h3>
                  <p className={`text-sm ${darkMode ? 'text-slate-500' : 'text-gray-400'}`}>
                    Browse a store and tap "Add" to get started.
                  </p>
                </div>
              ) : (
                <AnimatePresence initial={false}>
                  {items.map(item => (
                    <motion.div
                      key={`${item.businessId}-${item.productId}`}
                      initial={{ opacity: 0, height: 0, y: -10 }}
                      animate={{ opacity: 1, height: 'auto', y: 0 }}
                      exit={{ opacity: 0, height: 0, overflow: 'hidden' }}
                      transition={{ duration: 0.2 }}
                      className={`flex gap-3 p-3 rounded-2xl border ${
                        darkMode ? 'bg-slate-800 border-slate-700' : 'bg-gray-50 border-gray-100'
                      }`}
                    >
                      {/* Product image */}
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 rounded-xl object-cover shrink-0"
                      />

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm font-semibold truncate ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          {item.name}
                        </p>
                        <p className={`text-xs mb-2 ${darkMode ? 'text-slate-400' : 'text-gray-400'}`}>
                          {item.businessName}
                        </p>
                        <div className="flex items-center justify-between">
                          {/* Qty controls */}
                          <div className={`flex items-center gap-2 rounded-xl border px-2 py-1 ${darkMode ? 'border-slate-600 bg-slate-700' : 'border-gray-200 bg-white'}`}>
                            <button
                              onClick={() => updateQty(item.productId, item.businessId, -1)}
                              className={`w-5 h-5 flex items-center justify-center rounded-lg transition-colors ${darkMode ? 'hover:bg-slate-600 text-slate-300' : 'hover:bg-gray-100 text-gray-600'}`}
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className={`text-sm font-bold w-4 text-center ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                              {item.qty}
                            </span>
                            <button
                              onClick={() => updateQty(item.productId, item.businessId, +1)}
                              className={`w-5 h-5 flex items-center justify-center rounded-lg transition-colors ${darkMode ? 'hover:bg-slate-600 text-slate-300' : 'hover:bg-gray-100 text-gray-600'}`}
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          {/* Price + delete */}
                          <div className="flex items-center gap-2">
                            <span className="text-indigo-600 text-sm font-bold">
                              ₹{(item.price * item.qty).toLocaleString('en-IN')}
                            </span>
                            <button
                              onClick={() => removeItem(item.productId, item.businessId)}
                              className="p-1 rounded-lg text-red-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {/* Footer with total + checkout */}
            {items.length > 0 && (
              <div className={`px-5 py-4 border-t ${darkMode ? 'border-slate-800' : 'border-gray-100'}`}>
                {/* Order summary */}
                <div className={`flex items-center justify-between mb-1 text-sm ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>
                  <span>Subtotal ({totalCount} items)</span>
                  <span className={`font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    ₹{totalPrice.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className={`flex items-center justify-between mb-4 text-xs ${darkMode ? 'text-slate-500' : 'text-gray-400'}`}>
                  <span>Delivery charges</span>
                  <span className="text-green-500 font-semibold">Free</span>
                </div>

                {/* Checkout button */}
                <button
                  onClick={() => { onClose(); navigate('/checkout'); }}
                  className="w-full flex items-center justify-center gap-2 py-3.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-2xl text-sm font-bold transition-all shadow-lg shadow-indigo-200 active:scale-95"
                >
                  Proceed to Checkout
                  <ArrowRight className="w-4 h-4" />
                </button>

                {/* Clear cart */}
                <button
                  onClick={clearCart}
                  className={`w-full mt-2 py-2 text-xs font-medium transition-colors ${darkMode ? 'text-slate-500 hover:text-red-400' : 'text-gray-400 hover:text-red-500'}`}
                >
                  Clear cart
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
