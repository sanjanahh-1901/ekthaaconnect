import { Link } from 'react-router-dom';
import { Heart, ArrowLeft, Store } from 'lucide-react';
import { motion } from 'framer-motion';
import businesses from '../data/businesses';
import BusinessCard from '../components/BusinessCard';
import Footer from '../components/Footer';
import { useFavorites } from '../context/FavoritesContext';
import { useTheme } from '../context/ThemeContext';

export default function FavoritesPage() {
  const { favorites } = useFavorites();
  const { darkMode } = useTheme();

  const favBusinesses = businesses.filter(b => favorites.includes(b.id));

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-slate-900' : 'bg-slate-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-16">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link
            to="/"
            className={`p-2.5 rounded-xl border transition-colors ${
              darkMode
                ? 'bg-slate-800 border-slate-700 text-slate-300 hover:border-indigo-400'
                : 'bg-white border-gray-200 text-gray-600 hover:border-indigo-400'
            }`}
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className={`text-2xl font-extrabold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Saved Businesses
            </h1>
            <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>
              {favBusinesses.length} saved
            </p>
          </div>
        </div>

        {favBusinesses.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-24 text-center"
          >
            <div className="w-20 h-20 rounded-2xl bg-red-50 flex items-center justify-center mb-5">
              <Heart className="w-10 h-10 text-red-300" />
            </div>
            <h2 className={`text-xl font-bold mb-2 ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>
              No saved businesses yet
            </h2>
            <p className={`mb-6 ${darkMode ? 'text-slate-500' : 'text-gray-400'}`}>
              Tap the heart icon on any business to save it here.
            </p>
            <Link
              to="/"
              className="flex items-center gap-2 px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-semibold transition-colors"
            >
              <Store className="w-4 h-4" />
              Explore Businesses
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {favBusinesses.map((b, i) => (
              <BusinessCard key={b.id} business={b} index={i} />
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
