import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Product {
    id: string;
    name: string;
    price: number;
    description: string;
    image: string;
    stock: number;
}

export interface CartItem extends Product {
    quantity: number;
}

export interface Order {
    id: string;
    userId: string;
    items: CartItem[];
    total: number;
    date: string;
    status: 'pending' | 'completed' | 'cancelled';
}

interface ShopState {
    products: Product[];
    cart: CartItem[];
    orders: Order[];

    // Product Actions (Admin)
    addProduct: (product: Omit<Product, 'id'>) => void;
    updateProduct: (id: string, product: Partial<Product>) => void;
    deleteProduct: (id: string) => void;

    // Cart Actions
    addToCart: (product: Product) => void;
    removeFromCart: (productId: string) => void;
    updateCartQuantity: (productId: string, quantity: number) => void;
    clearCart: () => void;

    // Order Actions
    placeOrder: (userId: string) => boolean;
    updateOrderStatus: (orderId: string, status: Order['status']) => void; // Admin
}

const mockProducts: Product[] = [
    {
        id: 'p1',
        name: 'Wireless Headphones',
        price: 199000,
        description: 'High quality noise canceling wireless headphones',
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80',
        stock: 50
    },
    {
        id: 'p2',
        name: 'Mechanical Keyboard',
        price: 145000,
        description: 'RGB mechanical keyboard with tactile switches',
        image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=500&q=80',
        stock: 20
    },
    {
        id: 'p3',
        name: 'Ergonomic Mouse',
        price: 89000,
        description: 'Wireless ergonomic mouse for comfortable work',
        image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&q=80',
        stock: 100
    }
];

export const useShopStore = create<ShopState>()(
    persist(
        (set, get) => ({
            products: mockProducts,
            cart: [],
            orders: [],

            addProduct: (product) => set((state) => ({
                products: [...state.products, { ...product, id: Date.now().toString() }]
            })),

            updateProduct: (id, updated) => set((state) => ({
                products: state.products.map(p => p.id === id ? { ...p, ...updated } : p)
            })),

            deleteProduct: (id) => set((state) => ({
                products: state.products.filter(p => p.id !== id)
            })),

            addToCart: (product) => set((state) => {
                const existing = state.cart.find(item => item.id === product.id);
                if (existing) {
                    return {
                        cart: state.cart.map(item =>
                            item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                        )
                    };
                }
                return { cart: [...state.cart, { ...product, quantity: 1 }] };
            }),

            removeFromCart: (productId) => set((state) => ({
                cart: state.cart.filter(item => item.id !== productId)
            })),

            updateCartQuantity: (productId, quantity) => set((state) => ({
                cart: state.cart.map(item =>
                    item.id === productId ? { ...item, quantity } : item
                )
            })),

            clearCart: () => set({ cart: [] }),

            placeOrder: (userId) => {
                const state = get();
                if (state.cart.length === 0) return false;

                const newOrder: Order = {
                    id: `ord_${Date.now()}`,
                    userId,
                    items: [...state.cart],
                    total: state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
                    date: new Date().toISOString(),
                    status: 'completed' // For test, auto complete
                };

                // Deduct stock
                const updatedProducts = state.products.map(p => {
                    const cartItem = state.cart.find(c => c.id === p.id);
                    if (cartItem) {
                        return { ...p, stock: Math.max(0, p.stock - cartItem.quantity) };
                    }
                    return p;
                });

                set({
                    orders: [newOrder, ...state.orders],
                    cart: [], // Clear cart after order
                    products: updatedProducts
                });

                return true;
            },

            updateOrderStatus: (orderId, status) => set((state) => ({
                orders: state.orders.map(o => o.id === orderId ? { ...o, status } : o)
            }))
        }),
        {
            name: 'shop-data-storage',
        }
    )
);
