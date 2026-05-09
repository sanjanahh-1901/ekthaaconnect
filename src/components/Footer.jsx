import { MapPin } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Footer() {
  const { darkMode } = useTheme();

  return (
    <footer
      className={`py-10 mt-16 border-t ${
        darkMode ? 'bg-slate-900 border-slate-800 text-slate-400' : 'bg-gray-50 border-gray-200 text-gray-500'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <MapPin className="w-4 h-4 text-white" />
            </div>
            <span
              className="text-lg font-extrabold"
              style={{
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              ekthaa
            </span>
          </div>

          <p className="text-sm text-center">
            Discover and support local businesses in your neighbourhood.
          </p>


        </div>

        <div className="mt-6 text-center text-xs opacity-60">
          © {new Date().getFullYear()} ekthaa. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
