import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product } from '../data/products';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  customizations?: Record<string, any>;
}

interface CartStore {
  items: CartItem[];
  isOpen: boolean;
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  toggleCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
  subtotal: number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      subtotal: 0,
      
      addItem: (product) => {
        const items = get().items;
        const existing = items.find(item => item.id === product.id);
        
        let newItems: CartItem[];
        if (existing) {
          newItems = items.map(item =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          );
        } else {
          newItems = [...items, {
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1,
          }];
        }
        
        const newSubtotal = newItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        set({ items: newItems, subtotal: newSubtotal, isOpen: true });
      },
      
      removeItem: (productId) => {
        const newItems = get().items.filter(item => item.id !== productId);
        const newSubtotal = newItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        set({ items: newItems, subtotal: newSubtotal });
      },
      
      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }
        const newItems = get().items.map(item =>
          item.id === productId
            ? { ...item, quantity }
            : item
        );
        const newSubtotal = newItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        set({ items: newItems, subtotal: newSubtotal });
      },
      
      clearCart: () => set({ items: [], subtotal: 0 }),
      
      toggleCart: () => set({ isOpen: !get().isOpen }),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      
      getTotalItems: () => get().items.reduce((sum, item) => sum + item.quantity, 0),
      
      getTotalPrice: () => get().items.reduce(
        (sum, item) => sum + (item.price * item.quantity), 
        0
      ),
    }),
    {
      name: 'sweet-dreams-cart',
      partialize: (state) => ({ items: state.items, subtotal: state.subtotal }),
    }
  )
);

interface WishlistStore {
  items: Product[];
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  toggleItem: (product: Product) => void;
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],
      
      addItem: (product) => {
        if (!get().isInWishlist(product.id)) {
          set({ items: [...get().items, product] });
        }
      },
      
      removeItem: (productId) => {
        set({ items: get().items.filter(item => item.id !== productId) });
      },
      
      isInWishlist: (productId) => {
        return get().items.some(item => item.id === productId);
      },
      
      toggleItem: (product) => {
        if (get().isInWishlist(product.id)) {
          get().removeItem(product.id);
        } else {
          set({ items: [...get().items, product] });
        }
      },
    }),
    {
      name: 'sweet-dreams-wishlist',
    }
  )
);
