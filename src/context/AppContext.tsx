import React, { createContext, useContext, useReducer, useState, useEffect, useCallback } from 'react';
import { BaseProduct, ProductFactory } from '../models/Product';
import { CartModel } from '../models/Cart';
import { OrderModel } from '../models/Order';
import { CategoryModel } from '../models/Category';
import { CustomerData, Language, OrderData, ProductData, Track } from '../types';
import { INITIAL_PRODUCTS_DATA, CATEGORIES_DATA } from '../data/merchData';
import { TRACKS_DATA } from '../data/tracksData';
import { audioEngine } from '../audio/audioEngine';

// Toast Notification type
export interface Toast {
  id: string;
  type: 'success' | 'error' | 'info' | 'wardog';
  title: string;
  message: string;
}

// Cart actions for useReducer
export type CartAction =
  | { type: 'ADD_ITEM'; product: BaseProduct; quantity: number; size?: string }
  | { type: 'REMOVE_ITEM'; productId: string; size?: string }
  | { type: 'UPDATE_QTY'; productId: string; quantity: number; size?: string }
  | { type: 'APPLY_PROMO'; code: string }
  | { type: 'CLEAR_CART' }
  | { type: 'HYDRATE_CART'; items: { product: BaseProduct; quantity: number; selectedSize?: string }[] };

function cartReducer(state: CartModel, action: CartAction): CartModel {
  const newCart = new CartModel([...state.items]);
  newCart.promoCode = state.promoCode;
  newCart.discountPercent = state.discountPercent;

  switch (action.type) {
    case 'ADD_ITEM': {
      newCart.addItem(action.product, action.quantity, action.size);
      return newCart;
    }
    case 'REMOVE_ITEM': {
      newCart.removeItem(action.productId, action.size);
      return newCart;
    }
    case 'UPDATE_QTY': {
      newCart.updateQuantity(action.productId, action.quantity, action.size);
      return newCart;
    }
    case 'APPLY_PROMO': {
      newCart.applyPromoCode(action.code);
      return newCart;
    }
    case 'CLEAR_CART': {
      newCart.clear();
      return newCart;
    }
    case 'HYDRATE_CART': {
      return new CartModel(action.items);
    }
    default:
      return state;
  }
}

interface AppContextType {
  lang: Language;
  setLang: (l: Language) => void;
  activeTab: 'bio' | 'music' | 'merch' | 'concerts' | 'admin' | 'checkout';
  setActiveTab: (tab: 'bio' | 'music' | 'merch' | 'concerts' | 'admin' | 'checkout') => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  products: ProductData[];
  setProducts: React.Dispatch<React.SetStateAction<ProductData[]>>;
  categories: CategoryModel[];
  cart: CartModel;
  dispatchCart: React.Dispatch<CartAction>;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  orders: OrderModel[];
  createOrder: (customer: CustomerData) => Promise<{ success: boolean; orderId?: string; error?: string }>;
  currentTrack: Track | null;
  isPlaying: boolean;
  playTrack: (track: Track) => void;
  togglePlayPause: () => void;
  currentTime: number;
  seekTrack: (seconds: number) => void;
  volume: number;
  setVolume: (v: number) => void;
  toasts: Toast[];
  addToast: (toast: Omit<Toast, 'id'>) => void;
  removeToast: (id: string) => void;
  activeModalTrack: Track | null;
  setActiveModalTrack: (track: Track | null) => void;
  activeModalProduct: ProductData | null;
  setActiveModalProduct: (prod: ProductData | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Language>('ru');
  const [activeTab, setActiveTab] = useState<'bio' | 'music' | 'merch' | 'concerts' | 'admin' | 'checkout'>('bio');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Modals
  const [activeModalTrack, setActiveModalTrack] = useState<Track | null>(null);
  const [activeModalProduct, setActiveModalProduct] = useState<ProductData | null>(null);

  // Products from localStorage or initial
  const [products, setProducts] = useState<ProductData[]>(() => {
    try {
      const saved = localStorage.getItem('cm_products_v1');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to load products from storage:', e);
    }
    return INITIAL_PRODUCTS_DATA;
  });

  // Save products to localStorage on edit
  useEffect(() => {
    try {
      localStorage.setItem('cm_products_v1', JSON.stringify(products));
    } catch (e) {
      console.error('Failed to persist products:', e);
    }
  }, [products]);

  // Categories instances
  const categories = CATEGORIES_DATA.map((c) => new CategoryModel(c));

  // Cart with useReducer
  const [cart, dispatchCart] = useReducer(cartReducer, new CartModel());

  // Hydrate cart from localStorage
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('cm_cart_v1');
      if (savedCart) {
        const parsed = JSON.parse(savedCart) as { productId: string; quantity: number; selectedSize?: string }[];
        const items = parsed
          .map((item) => {
            const p = products.find((prod) => prod.id === item.productId);
            if (p) {
              return {
                product: ProductFactory.create(p),
                quantity: item.quantity,
                selectedSize: item.selectedSize,
              };
            }
            return null;
          })
          .filter(Boolean) as { product: BaseProduct; quantity: number; selectedSize?: string }[];

        dispatchCart({ type: 'HYDRATE_CART', items });
      }
    } catch (err) {
      console.error('Cart hydration error:', err);
    }
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('cm_cart_v1', JSON.stringify(cart.toJSON()));
    } catch (err) {
      console.error('Error saving cart:', err);
    }
  }, [cart]);

  // Orders in localStorage
  const [orders, setOrders] = useState<OrderModel[]>(() => {
    try {
      const savedOrders = localStorage.getItem('cm_orders_v1');
      if (savedOrders) {
        const parsed = JSON.parse(savedOrders) as OrderData[];
        return parsed.map((o) => new OrderModel(o));
      }
    } catch (e) {
      console.error('Error reading orders:', e);
    }
    return [];
  });

  // Audio Engine State
  const [currentTrack, setCurrentTrack] = useState<Track | null>(TRACKS_DATA[0]);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [volume, setVolumeState] = useState<number>(0.8);

  useEffect(() => {
    const unsub = audioEngine.subscribe((state) => {
      setIsPlaying(state.isPlaying);
      setCurrentTime(state.currentTime);
      if (state.trackId) {
        const found = TRACKS_DATA.find((t) => t.id === state.trackId);
        if (found) setCurrentTrack(found);
      }
    });
    return unsub;
  }, []);

  const playTrack = useCallback((track: Track) => {
    setCurrentTrack(track);
    audioEngine.playTrack(track.id, track.duration, track.bpm, track.key);
    addToast({
      type: 'wardog',
      title: 'City Morgue Radio',
      message: `Now Playing: ${track.title} [${track.album}]`,
    });
  }, []);

  const togglePlayPause = useCallback(() => {
    if (isPlaying) {
      audioEngine.pause();
    } else {
      if (currentTrack) {
        audioEngine.playTrack(currentTrack.id, currentTrack.duration, currentTrack.bpm, currentTrack.key);
      } else {
        playTrack(TRACKS_DATA[0]);
      }
    }
  }, [isPlaying, currentTrack, playTrack]);

  const seekTrack = useCallback((sec: number) => {
    audioEngine.seek(sec);
  }, []);

  const setVolume = useCallback((v: number) => {
    setVolumeState(v);
    audioEngine.setVolume(v);
  }, []);

  // Toasts
  const addToast = useCallback((toast: Omit<Toast, 'id'>) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { ...toast, id }]);
    setTimeout(() => {
      removeToast(id);
    }, 4500);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Checkout and Order Placement with real try-catch-finally and asynchronous simulation
  const createOrder = async (customer: CustomerData): Promise<{ success: boolean; orderId?: string; error?: string }> => {
    let success = false;
    let newOrderId = '';

    try {
      // Validate customer using OOP OrderModel validator
      const validation = OrderModel.validateCustomer(customer);
      if (!validation.valid) {
        const firstErrorKey = Object.keys(validation.errors)[0] as keyof CustomerData;
        const msg = validation.errors[firstErrorKey] || 'Validation error';
        throw new Error(msg);
      }

      if (cart.items.length === 0) {
        throw new Error(lang === 'ru' ? 'Корзина пуста!' : 'Your cart is empty!');
      }

      // Simulate async network POST request
      await new Promise((resolve) => setTimeout(resolve, 800));

      newOrderId = `CM-${Date.now().toString().slice(-6)}`;
      const orderRecord: OrderData = {
        id: newOrderId,
        items: cart.items.map((it) => ({
          productId: it.product.id,
          productName: it.product.name,
          price: it.product.price,
          quantity: it.quantity,
          selectedSize: it.selectedSize,
          image: it.product.image,
        })),
        customer,
        totalAmount: cart.getTotal(),
        discountAmount: cart.getDiscountAmount(),
        promoCode: cart.promoCode || undefined,
        status: 'processing',
        createdAt: new Date().toISOString(),
      };

      const newOrderModel = new OrderModel(orderRecord);
      const updatedOrders = [newOrderModel, ...orders];
      setOrders(updatedOrders);
      localStorage.setItem('cm_orders_v1', JSON.stringify(updatedOrders.map((o) => ({
        id: o.id,
        items: o.items,
        customer: o.customer,
        totalAmount: o.totalAmount,
        discountAmount: o.discountAmount,
        promoCode: o.promoCode,
        status: o.status,
        createdAt: o.createdAt,
      }))));

      // Clear the cart
      dispatchCart({ type: 'CLEAR_CART' });
      success = true;

      addToast({
        type: 'success',
        title: lang === 'ru' ? 'Заказ оформлен!' : 'Order Placed!',
        message: lang === 'ru' ? `Номер заказа #${newOrderId}. Подтверждение отправлено на ${customer.email}` : `Order #${newOrderId}. Receipt sent to ${customer.email}`,
      });

      return { success: true, orderId: newOrderId };
    } catch (err: unknown) {
      const errMsg = err instanceof Error ? err.message : 'Unknown checkout error';
      addToast({
        type: 'error',
        title: lang === 'ru' ? 'Ошибка заказа' : 'Order Error',
        message: errMsg,
      });
      return { success: false, error: errMsg };
    } finally {
      // Cleanup / final hook
    }
  };

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        activeTab,
        setActiveTab,
        selectedCategory,
        setSelectedCategory,
        products,
        setProducts,
        categories,
        cart,
        dispatchCart,
        isCartOpen,
        setIsCartOpen,
        orders,
        createOrder,
        currentTrack,
        isPlaying,
        playTrack,
        togglePlayPause,
        currentTime,
        seekTrack,
        volume,
        setVolume,
        toasts,
        addToast,
        removeToast,
        activeModalTrack,
        setActiveModalTrack,
        activeModalProduct,
        setActiveModalProduct,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
