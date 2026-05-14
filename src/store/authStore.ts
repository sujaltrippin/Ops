import { create } from 'zustand';

interface User {
  id: string;
  email: string;
  full_name: string;
  role: 'admin' | 'supervisor' | 'butler';
  avatar_url?: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (user: User) => void;
  logout: () => void;
}

// Simulated initial user for demo purposes if Supabase is not connected
const MOCK_USER: User | null = null; // We can set this to null initially so login is required

export const useAuthStore = create<AuthState>((set) => ({
  user: MOCK_USER,
  isAuthenticated: !!MOCK_USER,
  login: (user) => set({ user, isAuthenticated: true }),
  logout: () => set({ user: null, isAuthenticated: false }),
}));
