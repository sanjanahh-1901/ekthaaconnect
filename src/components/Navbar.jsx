import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Sun, Moon, Heart, Menu, X, MapPin, ShoppingCart, ClipboardList } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useFavorites } from '../context/FavoritesContext';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrdersContext';

export default function Navbar({ onSearch, onCartOpen }) {
  const { darkMode, toggle } = useTheme();
  const { favorites } = useFavorites();
  const { totalCount } = useCart();
  const { orders } = useOrders();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [query, setQuery] = useState('');
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = (e) => {
    setQuery(e.target.value);
    if (onSearch) onSearch(e.target.value);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'shadow-lg py-3'
          : 'py-4'
      } ${
        darkMode
          ? 'bg-slate-900/95 backdrop-blur-md border-b border-slate-800'
          : 'bg-white/95 backdrop-blur-md border-b border-gray-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-md">
              <MapPin className="w-5 h-5 text-white" />
            </div>
            <span
              className="text-xl font-extrabold tracking-tight"
              style={{
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              ekthaa
            </span>
          </Link>

          {/* Search bar – only on home, hidden on mobile (shown in hero) */}
          {isHome && (
            <div className="hidden md:flex flex-1 max-w-md relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={query}
                onChange={handleSearch}
                placeholder="Search businesses..."
                className={`w-full pl-9 pr-4 py-2.5 rounded-xl text-sm border transition-all outline-none focus:ring-2 focus:ring-indigo-400 ${
                  darkMode
                    ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-400'
                    : 'bg-gray-50 border-gray-200 text-gray-800 placeholder-gray-400'
                }`}
              />
            </div>
          )}

          {/* Right actions */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Cart button */}
            <button
              onClick={onCartOpen}
              className={`relative p-2 rounded-xl transition-colors ${
                darkMode
                  ? 'hover:bg-slate-800 text-slate-300'
                  : 'hover:bg-gray-100 text-gray-600'
              }`}
              aria-label="Open cart"
            >
              <ShoppingCart className="w-5 h-5" />
              {totalCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] bg-indigo-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center leading-none px-1">
                  {totalCount}
                </span>
              )}
            </button>

            {/* Order history */}
            <Link
              to="/orders"
              className={`relative p-2 rounded-xl transition-colors ${
                darkMode
                  ? 'hover:bg-slate-800 text-slate-300'
                  : 'hover:bg-gray-100 text-gray-600'
              }`}
              aria-label="Order history"
            >
              <ClipboardList className="w-5 h-5" />
              {orders.length > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] bg-emerald-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center leading-none px-1">
                  {orders.length}
                </span>
              )}
            </Link>

            {/* Favorites badge */}
            <Link
              to="/favorites"
              className={`relative p-2 rounded-xl transition-colors ${
                darkMode
                  ? 'hover:bg-slate-800 text-slate-300'
                  : 'hover:bg-gray-100 text-gray-600'
              }`}
            >
              <Heart className="w-5 h-5" />
              {favorites.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4.5 h-4.5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center leading-none px-1">
                  {favorites.length}
                </span>
              )}
            </Link>

            {/* Dark mode toggle */}
            <button
              onClick={toggle}
              className={`p-2 rounded-xl transition-colors ${
                darkMode
                  ? 'hover:bg-slate-800 text-amber-400'
                  : 'hover:bg-gray-100 text-indigo-600'
              }`}
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMenuOpen(p => !p)}
              className={`md:hidden p-2 rounded-xl transition-colors ${
                darkMode ? 'hover:bg-slate-800 text-slate-300' : 'hover:bg-gray-100 text-gray-600'
              }`}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile search + links */}
        {menuOpen && isHome && (
          <div className="md:hidden mt-3 pb-2 flex flex-col gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={query}
                onChange={handleSearch}
                placeholder="Search businesses..."
                className={`w-full pl-9 pr-4 py-2.5 rounded-xl text-sm border outline-none focus:ring-2 focus:ring-indigo-400 ${
                  darkMode
                    ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-400'
                    : 'bg-gray-50 border-gray-200 text-gray-800 placeholder-gray-400'
                }`}
              />
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
