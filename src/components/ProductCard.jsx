import { useState } from 'react';
import { ShoppingBag, Plus, Check } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product, business }) {
  const { darkMode } = useTheme();
  const { addItem, items } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  // Count how many of this product are already in cart
  const cartItem = items.find(
    i => i.productId === product.id && i.businessId === business?.id
  );
  const qtyInCart = cartItem ? cartItem.qty : 0;

  const handleAdd = () => {
    if (!product.available) return;
    addItem(product, business);
    // Show brief "Added ✓" feedback
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <div
      className={`rounded-2xl overflow-hidden border transition-all duration-200 hover:-translate-y-1 hover:shadow-lg ${
        darkMode ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-100 shadow-sm'
      }`}
    >
      {/* Product image */}
      <div className="relative h-40 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        {/* Availability badge */}
        <span
          className={`absolute top-2 right-2 text-xs font-bold px-2.5 py-1 rounded-full ${
            product.available
              ? 'bg-green-500 text-white'
              : 'bg-gray-400 text-white'
          }`}
        >
          {product.available ? 'In Stock' : 'Out of Stock'}
        </span>

        {/* Qty badge when items in cart */}
        {qtyInCart > 0 && (
          <span className="absolute top-2 left-2 bg-indigo-600 text-white text-xs font-bold px-2 py-1 rounded-full shadow">
            ×{qtyInCart} in cart
          </span>
        )}
      </div>

      {/* Info */}
      <div className="p-3">
        <h4
          className={`font-semibold text-sm leading-tight mb-1 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}
        >
          {product.name}
        </h4>

        <div className="flex items-center justify-between mt-2">
          <span className="text-indigo-600 font-bold text-base">
            ₹{product.price.toLocaleString('en-IN')}
          </span>

          <button
            onClick={handleAdd}
            disabled={!product.available}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 ${
              !product.available
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : justAdded
                ? 'bg-green-500 text-white scale-95'
                : 'bg-indigo-600 hover:bg-indigo-700 text-white active:scale-95'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-3 h-3" /> Added!
              </>
            ) : (
              <>
                <Plus className="w-3 h-3" />
                {qtyInCart > 0 ? 'Add More' : 'Add'}
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
