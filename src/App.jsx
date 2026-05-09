import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import Navbar from './components/Navbar';
import CartDrawer from './components/CartDrawer';
import HomePage from './pages/HomePage';
import BusinessDetailsPage from './pages/BusinessDetailsPage';
import FavoritesPage from './pages/FavoritesPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderHistoryPage from './pages/OrderHistoryPage';
import { ThemeProvider } from './context/ThemeContext';
import { FavoritesProvider } from './context/FavoritesContext';
import { CartProvider } from './context/CartContext';
import { OrdersProvider } from './context/OrdersContext';

function AnimatedRoutes() {
  const [search, setSearch] = useState('');
  const [cartOpen, setCartOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <>
      <Navbar
        onSearch={isHome ? setSearch : undefined}
        onCartOpen={() => setCartOpen(true)}
      />

      {/* Cart drawer — available globally on every page */}
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<HomePage externalSearch={search} />} />
          <Route path="/business/:id" element={<BusinessDetailsPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/orders" element={<OrderHistoryPage />} />
        </Routes>
      </AnimatePresence>
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <FavoritesProvider>
        <OrdersProvider>
          <CartProvider>
            <BrowserRouter>
              <AnimatedRoutes />
            </BrowserRouter>
          </CartProvider>
        </OrdersProvider>
      </FavoritesProvider>
    </ThemeProvider>
  );
}
