import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, MapPin, Phone, Clock, Heart, Share2 } from 'lucide-react';
import { motion } from 'framer-motion';
import businesses from '../data/businesses';
import ProductCard from '../components/ProductCard';
import Footer from '../components/Footer';
import { useTheme } from '../context/ThemeContext';
import { useFavorites } from '../context/FavoritesContext';

const CATEGORY_COLORS = {
  Grocery: 'bg-green-100 text-green-700',
  Electronics: 'bg-blue-100 text-blue-700',
  Clothing: 'bg-pink-100 text-pink-700',
  Pharmacy: 'bg-red-100 text-red-700',
  Restaurants: 'bg-orange-100 text-orange-700',
  Stationery: 'bg-yellow-100 text-yellow-700',
};

export default function BusinessDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { darkMode } = useTheme();
  const { toggle, isFav } = useFavorites();

  const business = businesses.find(b => b.id === id);

  if (!business) {
    return (
      <div className={`min-h-screen flex flex-col items-center justify-center ${darkMode ? 'bg-slate-900 text-white' : 'bg-slate-50 text-gray-800'}`}>
        <h2 className="text-2xl font-bold mb-3">Business not found</h2>
        <Link to="/" className="text-indigo-500 hover:underline">← Back to home</Link>
      </div>
    );
  }

  const fav = isFav(business.id);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: business.name, url: window.location.href });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-slate-900' : 'bg-slate-50'}`}>
      {/* Back button floating */}
      <div className="fixed top-4 left-4 z-50">
        <button
          onClick={() => navigate(-1)}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold shadow-lg transition-all ${
            darkMode
              ? 'bg-slate-800 text-white border border-slate-700 hover:border-indigo-400'
              : 'bg-white text-gray-800 border border-gray-200 hover:border-indigo-400'
          }`}
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
      </div>

      {/* Hero banner */}
      <div className="relative h-64 sm:h-80 md:h-96 overflow-hidden">
        <img
          src={business.image}
          alt={business.name}
          className="w-full h-full object-cover"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

        {/* Business title overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-7xl mx-auto"
          >
            <span className={`inline-block text-xs font-bold px-3 py-1 rounded-full mb-3 ${CATEGORY_COLORS[business.category] || 'bg-gray-100 text-gray-700'}`}>
              {business.category}
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
              {business.name}
            </h1>
          </motion.div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Info column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-1 space-y-4"
          >
            {/* Info card */}
            <div className={`rounded-2xl p-5 border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-100 shadow-sm'}`}>
              <h2 className={`text-lg font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Store Info</h2>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex">
                  {[1,2,3,4,5].map(s => (
                    <Star
                      key={s}
                      className={`w-4 h-4 ${s <= Math.round(business.rating) ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`}
                    />
                  ))}
                </div>
                <span className={`text-sm font-semibold ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>
                  {business.rating} / 5
                </span>
              </div>

              {/* Details */}
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-indigo-500 mt-0.5 shrink-0" />
                  <span className={`text-sm ${darkMode ? 'text-slate-300' : 'text-gray-600'}`}>{business.address}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-indigo-500 shrink-0" />
                  <a
                    href={`tel:${business.phone}`}
                    className="text-sm text-indigo-500 hover:text-indigo-600 font-medium"
                  >
                    {business.phone}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-indigo-500 shrink-0" />
                  <span className={`text-sm ${darkMode ? 'text-slate-300' : 'text-gray-600'}`}>{business.openHours}</span>
                </div>
              </div>

              <p className={`text-sm mt-4 pt-4 border-t ${darkMode ? 'text-slate-400 border-slate-700' : 'text-gray-500 border-gray-100'}`}>
                {business.description}
              </p>
            </div>

            {/* Action buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => toggle(business.id)}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold border transition-all ${
                  fav
                    ? 'bg-red-500 text-white border-red-500'
                    : darkMode
                    ? 'bg-slate-800 text-slate-300 border-slate-700 hover:border-red-400 hover:text-red-400'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-red-400 hover:text-red-500'
                }`}
              >
                <Heart className={`w-4 h-4 ${fav ? 'fill-white' : ''}`} />
                {fav ? 'Saved' : 'Save'}
              </button>
              <button
                onClick={handleShare}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold border transition-all ${
                  darkMode
                    ? 'bg-slate-800 text-slate-300 border-slate-700 hover:border-indigo-400 hover:text-indigo-400'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-indigo-400 hover:text-indigo-600'
                }`}
              >
                <Share2 className="w-4 h-4" />
                Share
              </button>
            </div>
          </motion.div>

          {/* Products column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="flex items-center justify-between mb-5">
              <h2 className={`text-xl font-extrabold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Products & Catalogue
              </h2>
              <span className={`text-sm px-3 py-1 rounded-full ${darkMode ? 'bg-slate-800 text-slate-400' : 'bg-gray-100 text-gray-500'}`}>
                {business.products.length} items
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {business.products.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.08 }}
                >
                  <ProductCard product={product} business={business} />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
