import { Link } from 'react-router-dom';
import { Star, MapPin, Heart, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useFavorites } from '../context/FavoritesContext';
import { useTheme } from '../context/ThemeContext';

const CATEGORY_COLORS = {
  Grocery: 'bg-green-100 text-green-700',
  Electronics: 'bg-blue-100 text-blue-700',
  Clothing: 'bg-pink-100 text-pink-700',
  Pharmacy: 'bg-red-100 text-red-700',
  Restaurants: 'bg-orange-100 text-orange-700',
  Stationery: 'bg-yellow-100 text-yellow-700',
};

export default function BusinessCard({ business, index = 0 }) {
  const { toggle, isFav } = useFavorites();
  const { darkMode } = useTheme();
  const fav = isFav(business.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      className={`card-hover rounded-2xl overflow-hidden border group ${
        darkMode
          ? 'bg-slate-800 border-slate-700'
          : 'bg-white border-gray-100 shadow-sm'
      }`}
    >
      {/* Image */}
      <div className="relative h-44 overflow-hidden">
        <img
          src={business.image}
          alt={business.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {/* Category badge */}
        <span
          className={`absolute top-3 left-3 text-xs font-bold px-3 py-1 rounded-full ${
            CATEGORY_COLORS[business.category] || 'bg-gray-100 text-gray-700'
          }`}
        >
          {business.category}
        </span>

        {/* Fav button */}
        <button
          onClick={(e) => { e.preventDefault(); toggle(business.id); }}
          className={`absolute top-3 right-3 p-2 rounded-full transition-all duration-200 ${
            fav
              ? 'bg-red-500 text-white shadow-md'
              : 'bg-white/80 text-gray-600 hover:bg-red-50 hover:text-red-500'
          }`}
          aria-label="Toggle favourite"
        >
          <Heart className={`w-4 h-4 ${fav ? 'fill-white' : ''}`} />
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-1">
          <h3
            className={`font-bold text-base leading-tight ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}
          >
            {business.name}
          </h3>
          {/* Rating */}
          <span className="flex items-center gap-1 text-amber-500 text-sm font-semibold shrink-0 ml-2">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            {business.rating}
          </span>
        </div>

        {/* Address */}
        <div className={`flex items-center gap-1 text-xs mb-2 ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>
          <MapPin className="w-3 h-3 shrink-0" />
          <span className="truncate">{business.address}</span>
        </div>

        {/* Description */}
        <p className={`text-sm line-clamp-2 mb-4 ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>
          {business.description}
        </p>

        {/* CTA */}
        <Link
          to={`/business/${business.id}`}
          className="flex items-center justify-center gap-2 w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-semibold transition-colors group"
        >
          View Store
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </motion.div>
  );
}
