import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { Product } from '../data/shopProducts';

export interface CartItem {
    product: Product;
    quantity: number;
}

interface CartState {
    items: CartItem[];
    isOpen: boolean;
}

type CartAction =
    | { type: 'ADD_ITEM'; payload: Product }
    | { type: 'REMOVE_ITEM'; payload: number }
    | { type: 'UPDATE_QUANTITY'; payload: { id: number; quantity: number } }
    | { type: 'TOGGLE_CART' }
    | { type: 'OPEN_CART' }
    | { type: 'CLOSE_CART' }
    | { type: 'CLEAR_CART' };

const initialState: CartState = {
    items: [],
    isOpen: false,
};

function cartReducer(state: CartState, action: CartAction): CartState {
    switch (action.type) {
        case 'ADD_ITEM': {
            const existingIndex = state.items.findIndex(item => item.product.id === action.payload.id);
            if (existingIndex >= 0) {
                const newItems = [...state.items];
                newItems[existingIndex] = {
                    ...newItems[existingIndex],
                    quantity: newItems[existingIndex].quantity + 1,
                };
                return { ...state, items: newItems };
            }
            return { ...state, items: [...state.items, { product: action.payload, quantity: 1 }] };
        }
        case 'REMOVE_ITEM':
            return { ...state, items: state.items.filter(item => item.product.id !== action.payload) };
        case 'UPDATE_QUANTITY': {
            if (action.payload.quantity <= 0) {
                return { ...state, items: state.items.filter(item => item.product.id !== action.payload.id) };
            }
            return {
                ...state,
                items: state.items.map(item =>
                    item.product.id === action.payload.id
                        ? { ...item, quantity: action.payload.quantity }
                        : item
                ),
            };
        }
        case 'TOGGLE_CART':
            return { ...state, isOpen: !state.isOpen };
        case 'OPEN_CART':
            return { ...state, isOpen: true };
        case 'CLOSE_CART':
            return { ...state, isOpen: false };
        case 'CLEAR_CART':
            return { ...state, items: [] };
        default:
            return state;
    }
}

interface CartContextType {
    state: CartState;
    addItem: (product: Product) => void;
    removeItem: (id: number) => void;
    updateQuantity: (id: number, quantity: number) => void;
    toggleCart: () => void;
    openCart: () => void;
    closeCart: () => void;
    clearCart: () => void;
    totalItems: number;
    subtotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
    const [state, dispatch] = useReducer(cartReducer, initialState, () => {
        try {
            const saved = localStorage.getItem('scout-cart');
            return saved ? { ...initialState, items: JSON.parse(saved) } : initialState;
        } catch {
            return initialState;
        }
    });

    useEffect(() => {
        localStorage.setItem('scout-cart', JSON.stringify(state.items));
    }, [state.items]);

    const totalItems = state.items.reduce((sum: number, item: CartItem) => sum + item.quantity, 0);
    const subtotal = state.items.reduce((sum: number, item: CartItem) => sum + item.product.price * item.quantity, 0);

    const addItem = (product: Product) => dispatch({ type: 'ADD_ITEM', payload: product });
    const removeItem = (id: number) => dispatch({ type: 'REMOVE_ITEM', payload: id });
    const updateQuantity = (id: number, quantity: number) => dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity } });
    const toggleCart = () => dispatch({ type: 'TOGGLE_CART' });
    const openCart = () => dispatch({ type: 'OPEN_CART' });
    const closeCart = () => dispatch({ type: 'CLOSE_CART' });
    const clearCart = () => dispatch({ type: 'CLEAR_CART' });

    return (
        <CartContext.Provider value={{
            state,
            addItem,
            removeItem,
            updateQuantity,
            toggleCart,
            openCart,
            closeCart,
            clearCart,
            totalItems,
            subtotal,
        }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
}
