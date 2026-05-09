import { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('ekthaa-cart') || '[]');
    } catch {
      return [];
    }
  });

  // Persist cart to localStorage on every change
  useEffect(() => {
    localStorage.setItem('ekthaa-cart', JSON.stringify(items));
  }, [items]);

  /** Add a product to the cart (or increase qty if already present) */
  const addItem = (product, business) => {
    setItems(prev => {
      const existing = prev.find(i => i.productId === product.id && i.businessId === business.id);
      if (existing) {
        return prev.map(i =>
          i.productId === product.id && i.businessId === business.id
            ? { ...i, qty: i.qty + 1 }
            : i
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          businessId: business.id,
          businessName: business.name,
          name: product.name,
          price: product.price,
          image: product.image,
          qty: 1,
        },
      ];
    });
  };

  /** Remove a specific item completely */
  const removeItem = (productId, businessId) => {
    setItems(prev => prev.filter(i => !(i.productId === productId && i.businessId === businessId)));
  };

  /** Update quantity (removes item if qty reaches 0) */
  const updateQty = (productId, businessId, delta) => {
    setItems(prev =>
      prev
        .map(i =>
          i.productId === productId && i.businessId === businessId
            ? { ...i, qty: i.qty + delta }
            : i
        )
        .filter(i => i.qty > 0)
    );
  };

  /** Clear the entire cart */
  const clearCart = () => setItems([]);

  /** Total number of individual items (sum of all qtys) */
  const totalCount = items.reduce((sum, i) => sum + i.qty, 0);

  /** Total price */
  const totalPrice = items.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, updateQty, clearCart, totalCount, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
