import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface User {
    id: string;
    email: string;
    name: string;
    role: 'user' | 'admin';
}

interface AuthState {
    user: User | null;
    users: User[]; // Mock DB for all users
    login: (email: string, pass: string) => boolean;
    register: (name: string, email: string, pass: string) => boolean;
    logout: () => void;
    updateUserRole: (userId: string, newRole: 'user' | 'admin') => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set, get) => ({
            user: null,
            users: [
                { id: '1', email: 'admin@test.com', name: 'Admin', role: 'admin' },
                { id: '2', email: 'user@test.com', name: 'Test User', role: 'user' },
            ], // Initial mock users

            login: (email, pass) => {
                // Mock authentication (password is ignored for test purposes, just checking email existence)
                const foundUser = get().users.find(u => u.email === email);
                if (foundUser) {
                    set({ user: foundUser });
                    return true;
                }
                return false;
            },

            register: (name, email, pass) => {
                const exists = get().users.some(u => u.email === email);
                if (exists) return false;

                const newUser: User = {
                    id: Date.now().toString(),
                    name,
                    email,
                    role: 'user' // Default role
                };

                set((state) => ({
                    users: [...state.users, newUser],
                    user: newUser // Auto login after register
                }));
                return true;
            },

            logout: () => set({ user: null }),

            updateUserRole: (userId, newRole) => {
                set((state) => ({
                    users: state.users.map(u => u.id === userId ? { ...u, role: newRole } : u),
                    // If current user's role is updated, reflect it
                    user: state.user?.id === userId ? { ...state.user, role: newRole } : state.user
                }));
            }
        }),
        {
            name: 'shop-auth-storage',
        }
    )
);
