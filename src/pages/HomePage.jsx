import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Store } from 'lucide-react';
import HeroSection from '../components/HeroSection';
import CategoryFilter from '../components/CategoryFilter';
import BusinessCard from '../components/BusinessCard';
import Footer from '../components/Footer';
import { BusinessCardSkeleton } from '../components/SkeletonCard';
import businesses from '../data/businesses';
import { useTheme } from '../context/ThemeContext';

const PAGE_SIZE = 6;

export default function HomePage({ externalSearch = '' }) {
  const { darkMode } = useTheme();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  // Simulate initial loading
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(t);
  }, []);

  // Reset to page 1 on filter change
  useEffect(() => { setPage(1); }, [search, category]);

  const filtered = useMemo(() => {
    // Merge: prefer whichever search input was last changed
    const effectiveSearch = externalSearch || search;
    return businesses.filter(b => {
      const matchCat = category === 'All' || b.category === category;
      const q = effectiveSearch.toLowerCase().trim();
      const matchSearch =
        !q ||
        b.name.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q) ||
        b.description.toLowerCase().includes(q) ||
        b.address.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [search, category, externalSearch]);

  const paginated = filtered.slice(0, page * PAGE_SIZE);
  const hasMore = paginated.length < filtered.length;

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-slate-900' : 'bg-slate-50'}`}>
      {/* Hero */}
      <HeroSection onSearch={setSearch} />

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10" id="business-grid">
        {/* Section header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className={`text-2xl font-extrabold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              {category === 'All' ? 'All Businesses' : category}
            </h2>
            <p className={`text-sm mt-0.5 ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>
              {filtered.length} business{filtered.length !== 1 ? 'es' : ''} found
            </p>
          </div>

          {/* Inline search for when hero is scrolled past */}
          <div className={`relative hidden sm:flex items-center gap-2 max-w-xs w-full`}>
            <Search className="absolute left-3 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search businesses..."
              className={`w-full pl-9 pr-4 py-2.5 rounded-xl text-sm border outline-none focus:ring-2 focus:ring-indigo-400 transition-all ${
                darkMode
                  ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-400'
                  : 'bg-white border-gray-200 text-gray-800'
              }`}
            />
          </div>
        </div>

        {/* Category filter */}
        <div className="mb-8">
          <CategoryFilter selected={category} onSelect={setCategory} />
        </div>

        {/* Business grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <BusinessCardSkeleton key={i} />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-24"
          >
            <Store className={`w-16 h-16 mx-auto mb-4 ${darkMode ? 'text-slate-600' : 'text-gray-300'}`} />
            <h3 className={`text-xl font-bold mb-2 ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>
              No businesses found
            </h3>
            <p className={`${darkMode ? 'text-slate-500' : 'text-gray-400'}`}>
              Try adjusting your search or category filter.
            </p>
            <button
              onClick={() => { setSearch(''); setCategory('All'); }}
              className="mt-6 px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-semibold transition-colors"
            >
              Clear filters
            </button>
          </motion.div>
        ) : (
          <>
            <AnimatePresence mode="wait">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {paginated.map((b, i) => (
                  <BusinessCard key={b.id} business={b} index={i} />
                ))}
              </div>
            </AnimatePresence>

            {/* Load more */}
            {hasMore && (
              <div className="mt-10 text-center">
                <button
                  onClick={() => setPage(p => p + 1)}
                  className={`px-8 py-3 rounded-xl text-sm font-semibold border transition-all ${
                    darkMode
                      ? 'bg-slate-800 border-slate-700 text-white hover:border-indigo-400 hover:text-indigo-400'
                      : 'bg-white border-gray-200 text-gray-700 hover:border-indigo-400 hover:text-indigo-600'
                  }`}
                >
                  Load more businesses
                </button>
              </div>
            )}
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}
