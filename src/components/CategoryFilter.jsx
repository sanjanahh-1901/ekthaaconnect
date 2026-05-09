import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

const CATEGORIES = [
  { name: 'All', emoji: '🏪' },
  { name: 'Grocery', emoji: '🥦' },
  { name: 'Electronics', emoji: '📱' },
  { name: 'Clothing', emoji: '👗' },
  { name: 'Pharmacy', emoji: '💊' },
  { name: 'Restaurants', emoji: '🍽️' },
  { name: 'Stationery', emoji: '✏️' },
];

export default function CategoryFilter({ selected, onSelect }) {
  const { darkMode } = useTheme();

  return (
    <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
      {CATEGORIES.map((cat, i) => {
        const active = selected === cat.name;
        return (
          <motion.button
            key={cat.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => onSelect(cat.name)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-200 border ${
              active
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-200'
                : darkMode
                ? 'bg-slate-800 text-slate-300 border-slate-700 hover:border-indigo-400 hover:text-indigo-400'
                : 'bg-white text-gray-600 border-gray-200 hover:border-indigo-300 hover:text-indigo-600'
            }`}
          >
            <span className="text-base">{cat.emoji}</span>
            <span>{cat.name}</span>
          </motion.button>
        );
      })}
    </div>
  );
}
