import { create } from 'zustand';
import { User } from '../types';
import { STORAGE_KEYS } from '../utils/constants';
import { getStorageItem, setStorageItem, removeStorageItem } from '../utils/storage';

interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  login: (user: User, remember: boolean) => void;
  logout: () => void;
}

const storedAuth = getStorageItem<{ isAuthenticated: boolean; user: User | null }>(STORAGE_KEYS.AUTH, {
  isAuthenticated: false,
  user: null,
});

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: storedAuth.isAuthenticated,
  user: storedAuth.user,
  login: (user, remember) => {
    const authData = { isAuthenticated: true, user };
    set(authData);
    if (remember) {
      setStorageItem(STORAGE_KEYS.AUTH, authData);
    } else {
      // If not remember me, we still set state but don't persist to local storage permanently 
      // (For this demo, we can just use localStorage for simplicity, or sessionStorage if strict 'session' needed)
      // We'll stick to localStorage as per requirements but clear it on logout.
      sessionStorage.setItem(STORAGE_KEYS.AUTH, JSON.stringify(authData));
    }
  },
  logout: () => {
    set({ isAuthenticated: false, user: null });
    removeStorageItem(STORAGE_KEYS.AUTH);
    sessionStorage.removeItem(STORAGE_KEYS.AUTH);
  },
}));