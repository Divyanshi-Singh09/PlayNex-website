'use client';
import React, {createContext, useContext, useEffect, useMemo, useRef, useState, useCallback} from 'react';
import {formatPrice} from '@/lib/shopify';

export type CartItem = {
  id: string;
  handle: string;
  title: string;
  variantTitle: string;
  image: string | null;
  amount: string;
  currency: string;
  quantity: number;
  vendor: string;
  category: 'original' | 'discover';
};

type CartContextType = {
  items: CartItem[];
  count: number;
  total: number;
  currency: string;
  add: (item: CartItem) => boolean;
  remove: (id: string) => void;
  update: (id: string, quantity: number) => void;
  clear: () => void;
  loadForUser: (userId: string, pendingItem?: CartItem | null) => { restoredCount: number; addedPending: boolean };
  resetActiveBag: () => void;
  open: boolean;
  setOpen: (state: boolean) => void;
  showToast: (msg: string) => void;
};

const CartContext = createContext<CartContextType | null>(null);
const LEGACY_KEY = 'playnex-shop-cart-v2';
const USER_CART_PREFIX = 'playnex-shop-cart-user-v1:';

function getUserCartKey(userId: string) {
  return `${USER_CART_PREFIX}${encodeURIComponent(userId.trim().toLowerCase())}`;
}

function sanitizeItems(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(
      (x): x is CartItem =>
        Boolean(x) &&
        typeof x.id === 'string' &&
        Number.isInteger(x.quantity) &&
        x.quantity > 0
    )
    .slice(0, 50);
}

function readUserCart(userId: string): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const value = localStorage.getItem(getUserCartKey(userId));
    if (!value) return [];
    return sanitizeItems(JSON.parse(value));
  } catch {
    return [];
  }
}

function writeUserCart(userId: string, nextItems: CartItem[]) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(getUserCartKey(userId), JSON.stringify(nextItems));
  } catch {}
}

function mergeItem(list: CartItem[], item: CartItem): CartItem[] {
  const found = list.find((x) => x.id === item.id);
  return found
    ? list.map((x) =>
        x.id === item.id ? {...x, quantity: Math.min(10, x.quantity + item.quantity)} : x
      )
    : [...list, item];
}

export function CartProvider({children}: {children: React.ReactNode}) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const ownerIdRef = useRef<string | null>(null);
  const itemsRef = useRef<CartItem[]>([]);

  // Remove any legacy unauthenticated guest cart so signed-out visitors always start empty
  useEffect(() => {
    try {
      localStorage.removeItem(LEGACY_KEY);
    } catch {}
  }, []);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  const applyItems = useCallback((next: CartItem[], persist = true) => {
    itemsRef.current = next;
    setItems(next);
    if (persist && ownerIdRef.current) {
      writeUserCart(ownerIdRef.current, next);
    }
  }, []);

  const loadForUser = useCallback(
    (userId: string, pendingItem?: CartItem | null) => {
      const normalized = userId.trim().toLowerCase();
      if (!normalized) return {restoredCount: 0, addedPending: false};

      const isSameOwner = ownerIdRef.current === normalized;
      const baseItems = isSameOwner ? itemsRef.current : readUserCart(normalized);
      const restoredCount = baseItems.reduce((sum, i) => sum + i.quantity, 0);

      ownerIdRef.current = normalized;

      if (pendingItem) {
        const next = mergeItem(baseItems, pendingItem);
        applyItems(next, true);
        showToast(`Added "${pendingItem.title}" to your bag!`);
        setOpen(true);
        return {restoredCount, addedPending: true};
      }

      if (!isSameOwner) {
        applyItems(baseItems, false);
      }

      return {restoredCount, addedPending: false};
    },
    [applyItems, showToast]
  );

  const resetActiveBag = useCallback(() => {
    ownerIdRef.current = null;
    itemsRef.current = [];
    setItems([]);
    setOpen(false);
  }, []);

  const add = useCallback(
    (item: CartItem) => {
      if (!ownerIdRef.current) {
        return false;
      }
      const next = mergeItem(itemsRef.current, item);
      applyItems(next, true);
      showToast(`Added "${item.title}" to your bag!`);
      setOpen(true);
      return true;
    },
    [applyItems, showToast]
  );

  const update = useCallback(
    (id: string, quantity: number) => {
      if (!ownerIdRef.current) return;
      const next =
        quantity <= 0
          ? itemsRef.current.filter((x) => x.id !== id)
          : itemsRef.current.map((x) =>
              x.id === id ? {...x, quantity: Math.max(1, Math.min(10, quantity))} : x
            );
      applyItems(next, true);
    },
    [applyItems]
  );

  const clear = useCallback(() => {
    if (ownerIdRef.current) {
      try {
        localStorage.removeItem(getUserCartKey(ownerIdRef.current));
      } catch {}
    }
    itemsRef.current = [];
    setItems([]);
  }, []);

  const remove = useCallback(
    (id: string) => {
      if (!ownerIdRef.current) return;
      const item = itemsRef.current.find((x) => x.id === id);
      if (item) {
        showToast(`Removed "${item.title}" from your bag`);
      }
      const next = itemsRef.current.filter((x) => x.id !== id);
      applyItems(next, true);
    },
    [applyItems, showToast]
  );

  const value = useMemo(
    () => ({
      items,
      count: items.reduce((s, i) => s + i.quantity, 0),
      total: items.reduce((s, i) => s + Number(i.amount) * i.quantity, 0),
      currency: items[0]?.currency || 'INR',
      add,
      remove,
      update,
      clear,
      loadForUser,
      resetActiveBag,
      open,
      setOpen,
      showToast
    }),
    [items, open, add, remove, update, clear, loadForUser, resetActiveBag, showToast]
  );

  return (
    <CartContext.Provider value={value}>
      {children}
      {toast && (
        <div className="cart-toast" role="status" aria-live="polite" onClick={() => setToast(null)}>
          <span className="cart-toast-icon">✓</span>
          <span className="cart-toast-msg">{toast}</span>
          <button type="button" className="cart-toast-close" aria-label="Dismiss notification">
            ×
          </button>
        </div>
      )}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart requires CartProvider');
  return ctx;
}

export const price = (amount: number, currency = 'INR') => formatPrice(amount, currency);
