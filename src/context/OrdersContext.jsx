import { createContext, useContext, useState, useEffect } from 'react';

const OrdersContext = createContext();

export function OrdersProvider({ children }) {
  const [orders, setOrders] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('ekthaa-orders') || '[]');
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('ekthaa-orders', JSON.stringify(orders));
  }, [orders]);

  /**
   * Place a new order.
   * @param {object} payload - { items, totalPrice, address, payment, upiId }
   * @returns {string} orderNo
   */
  const placeOrder = ({ items, totalPrice, address, payment, upiId }) => {
    const orderNo = `EK${Date.now().toString().slice(-7)}`;
    const newOrder = {
      id: orderNo,
      placedAt: new Date().toISOString(),
      status: 'Confirmed',          // Confirmed → Processing → Delivered
      items: items.map(i => ({ ...i })),
      totalPrice,
      address,
      payment,
      upiId: upiId || null,
    };
    setOrders(prev => [newOrder, ...prev]);  // newest first
    return orderNo;
  };

  const clearOrders = () => setOrders([]);

  return (
    <OrdersContext.Provider value={{ orders, placeOrder, clearOrders }}>
      {children}
    </OrdersContext.Provider>
  );
}

export const useOrders = () => useContext(OrdersContext);
