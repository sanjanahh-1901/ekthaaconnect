import { useTheme } from '../context/ThemeContext';

function Shimmer({ className }) {
  const { darkMode } = useTheme();
  return (
    <div
      className={`animate-pulse rounded-xl ${darkMode ? 'bg-slate-700' : 'bg-gray-200'} ${className}`}
    />
  );
}

export function BusinessCardSkeleton() {
  const { darkMode } = useTheme();
  return (
    <div className={`rounded-2xl overflow-hidden border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-100'}`}>
      <Shimmer className="h-44 rounded-none" />
      <div className="p-4 space-y-3">
        <Shimmer className="h-4 w-3/4" />
        <Shimmer className="h-3 w-1/2" />
        <Shimmer className="h-3 w-full" />
        <Shimmer className="h-3 w-5/6" />
        <Shimmer className="h-10 w-full mt-2" />
      </div>
    </div>
  );
}

export function ProductCardSkeleton() {
  const { darkMode } = useTheme();
  return (
    <div className={`rounded-2xl overflow-hidden border ${darkMode ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-100'}`}>
      <Shimmer className="h-40 rounded-none" />
      <div className="p-3 space-y-2">
        <Shimmer className="h-4 w-3/4" />
        <Shimmer className="h-3 w-1/2" />
        <Shimmer className="h-8 w-full" />
      </div>
    </div>
  );
}
