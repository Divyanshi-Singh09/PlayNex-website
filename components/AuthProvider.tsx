'use client';

import React, {createContext, useContext, useEffect, useState, useCallback} from 'react';
import type {CustomerUser} from '@/lib/shopify-customer';
import {useCart, type CartItem} from './CartProvider';

type AuthContextType = {
  user: CustomerUser | null;
  loading: boolean;
  isAuthModalOpen: boolean;
  authModalReason: 'checkout' | 'account' | 'cart' | null;
  pendingCartItem: CartItem | null;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (data: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    phone?: string;
    address?: {
      address1: string;
      address2?: string;
      city: string;
      province: string;
      zip: string;
      country?: string;
    };
  }) => Promise<{ success: boolean; error?: string }>;
  updateDetails: (data: {
    firstName?: string;
    lastName?: string;
    phone?: string;
    address1?: string;
    address2?: string;
    city?: string;
    province?: string;
    zip?: string;
    country?: string;
  }) => Promise<{ success: boolean; error?: string; customer?: CustomerUser }>;
  refreshUser: () => Promise<CustomerUser | null>;
  logout: () => Promise<void>;
  recoverPassword: (email: string) => Promise<{ success: boolean; error?: string }>;
  openAuthModal: (reasonOrItem?: 'checkout' | 'account' | 'cart' | CartItem) => void;
  closeAuthModal: () => void;
};

function getCustomerCartKey(customer: CustomerUser) {
  return (customer.id || customer.email || '').trim().toLowerCase();
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({children}: {children: React.ReactNode}) {
  const [user, setUser] = useState<CustomerUser | null>(() => {
    if (typeof window === 'undefined') return null;
    try {
      const saved = localStorage.getItem('playnex_customer_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(true);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalReason, setAuthModalReason] = useState<'checkout' | 'account' | 'cart' | null>(null);
  const [pendingCartItem, setPendingCartItem] = useState<CartItem | null>(null);
  const cart = useCart();
  const {loadForUser, resetActiveBag, setOpen: setCartOpen, showToast} = cart;

  // Load session from cookie on mount
  const refreshUser = useCallback(async () => {
    try {
      const res = await fetch('/api/auth/me');
      if (res.ok) {
        const data = await res.json();
        if (data.customer) {
          setUser(data.customer);
          try {
            localStorage.setItem('playnex_customer_user', JSON.stringify(data.customer));
          } catch {}
          loadForUser(getCustomerCartKey(data.customer));
          return data.customer;
        }
      }
    } catch (err) {
      console.error('Session refresh failed:', err);
    }
    return null;
  }, [loadForUser]);

  useEffect(() => {
    let mounted = true;
    async function checkAuth() {
      try {
        const res = await fetch('/api/auth/me');
        if (res.ok) {
          const data = await res.json();
          if (mounted && data.customer) {
            setUser(data.customer);
            try {
              localStorage.setItem('playnex_customer_user', JSON.stringify(data.customer));
            } catch {}
            loadForUser(getCustomerCartKey(data.customer));
          } else if (mounted) {
            setUser(null);
            try {
              localStorage.removeItem('playnex_customer_user');
            } catch {}
            resetActiveBag();
          }
        } else if (mounted) {
          setUser(null);
          try {
            localStorage.removeItem('playnex_customer_user');
          } catch {}
          resetActiveBag();
        }
      } catch (err) {
        console.error('Session check failed:', err);
        if (mounted) {
          // On transient network error, restore cached user's bag only if cached session exists
          try {
            const saved = localStorage.getItem('playnex_customer_user');
            if (saved) {
              const parsed = JSON.parse(saved) as CustomerUser;
              if (parsed?.id || parsed?.email) {
                loadForUser(getCustomerCartKey(parsed));
              }
            }
          } catch {}
        }
      } finally {
        if (mounted) setLoading(false);
      }
    }
    checkAuth();
    return () => {
      mounted = false;
    };
  }, [loadForUser, resetActiveBag]);

  const openAuthModal = useCallback((reasonOrItem?: 'checkout' | 'account' | 'cart' | CartItem) => {
    // If the person is already signed in, do NOT ask them for signin!
    if (user) {
      if (reasonOrItem === 'checkout' || reasonOrItem === 'cart') {
        setCartOpen(true);
      }
      return;
    }

    if (typeof reasonOrItem === 'string') {
      setAuthModalReason(reasonOrItem);
      setPendingCartItem(null);
    } else if (reasonOrItem && typeof reasonOrItem === 'object') {
      setPendingCartItem(reasonOrItem);
      setAuthModalReason('cart');
    } else {
      setAuthModalReason(null);
      setPendingCartItem(null);
    }
    setIsAuthModalOpen(true);
  }, [user, setCartOpen]);

  const closeAuthModal = useCallback(() => {
    setIsAuthModalOpen(false);
    setAuthModalReason(null);
    setPendingCartItem(null);
  }, []);

  const handlePostAuthAction = useCallback(
    (customer: CustomerUser) => {
      setUser(customer);
      try {
        localStorage.setItem('playnex_customer_user', JSON.stringify(customer));
      } catch {}
      setIsAuthModalOpen(false);

      const {restoredCount, addedPending} = loadForUser(
        getCustomerCartKey(customer),
        pendingCartItem
      );

      if (addedPending) {
        setPendingCartItem(null);
      } else if (authModalReason === 'checkout' || authModalReason === 'cart') {
        // Reopen cart drawer for checkout / bag flow
        setCartOpen(true);
      } else if (restoredCount > 0) {
        showToast(
          `Welcome back! ${restoredCount} saved ${restoredCount === 1 ? 'item is' : 'items are'} back in your bag.`
        );
      }
      setAuthModalReason(null);
    },
    [pendingCartItem, authModalReason, loadForUser, setCartOpen, showToast]
  );

  const login = async (email: string, password: string) => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({email, password})
      });
      const data = await res.json();
      if (!res.ok || !data.customer) {
        return {success: false, error: data.error || 'Invalid email or password.'};
      }
      handlePostAuthAction(data.customer);
      return {success: true};
    } catch {
      return {success: false, error: 'Network error. Please try again.'};
    }
  };

  const register = async (data: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    phone?: string;
    address?: {
      address1: string;
      address2?: string;
      city: string;
      province: string;
      zip: string;
      country?: string;
    };
  }) => {
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(data)
      });
      const resData = await res.json();
      if (!res.ok || !resData.customer) {
        return {success: false, error: resData.error || 'Registration failed.'};
      }
      // Do not sign the user in automatically; caller redirects them to the login section
      return {success: true};
    } catch {
      return {success: false, error: 'Network error. Please try again.'};
    }
  };

  const updateDetails = async (data: {
    firstName?: string;
    lastName?: string;
    phone?: string;
    address1?: string;
    address2?: string;
    city?: string;
    province?: string;
    zip?: string;
    country?: string;
  }) => {
    try {
      const res = await fetch('/api/auth/details', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(data)
      });
      const resData = await res.json();
      if (!res.ok || !resData.customer) {
        return {success: false, error: resData.error || 'Could not update profile details.'};
      }
      setUser(resData.customer);
      try {
        localStorage.setItem('playnex_customer_user', JSON.stringify(resData.customer));
        if (resData.customer.defaultAddress || resData.customer.phone) {
          localStorage.setItem(
            'playnex_saved_delivery_address',
            JSON.stringify({
              phone: resData.customer.phone || data.phone || '',
              address1: resData.customer.defaultAddress?.address1 || data.address1 || '',
              address2: resData.customer.defaultAddress?.address2 || data.address2 || '',
              city: resData.customer.defaultAddress?.city || data.city || '',
              province: resData.customer.defaultAddress?.province || data.province || '',
              zip: resData.customer.defaultAddress?.zip || data.zip || '',
              country: resData.customer.defaultAddress?.country || data.country || 'India'
            })
          );
        }
      } catch {}
      return {success: true, customer: resData.customer};
    } catch {
      return {success: false, error: 'Network error. Please try again.'};
    }
  };

  const logout = async () => {
    try {
      await fetch('/api/auth/logout', {method: 'POST'});
    } catch {
      // Ignored
    } finally {
      setUser(null);
      try {
        localStorage.removeItem('playnex_customer_user');
      } catch {}
      setPendingCartItem(null);
      // Remove items from the visible bag on logout while keeping them saved for this account's next sign-in
      resetActiveBag();
      showToast('Signed out. Sign back in anytime to see your saved bag.');
    }
  };

  const recoverPassword = async (email: string) => {
    try {
      const res = await fetch('/api/auth/recover', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({email})
      });
      const data = await res.json();
      if (!res.ok) {
        return {success: false, error: data.error || 'Password recovery failed.'};
      }
      return {success: true};
    } catch {
      return {success: false, error: 'Network error. Please try again.'};
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthModalOpen,
        authModalReason,
        pendingCartItem,
        login,
        register,
        updateDetails,
        refreshUser,
        logout,
        recoverPassword,
        openAuthModal,
        closeAuthModal
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

