// context/CartContext.js
import React, { createContext, useState, useContext, useCallback } from 'react';
import * as api from '../services/api';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);
    const [total, setTotal] = useState(0);

    const fetchCart = useCallback(async () => {
        try {
            const { data } = await api.getCart();
            setCartItems(data.cartItems);
            setTotal(data.total);
        } catch (error) {
            console.error('Error fetching cart:', error);
        }
    }, []);

    const handleAddToCart = async (productId, quantity) => {
        try {
            await api.addToCart(productId, quantity);
            fetchCart(); // Refresh cart from backend
        } catch (error) {
            console.error('Error adding to cart:', error);
        }
    };

    const handleRemoveFromCart = async (id) => {
        try {
            await api.removeFromCart(id);
            fetchCart(); // Refresh cart
        } catch (error) {
            console.error('Error removing from cart:', error);
        }
    };
    
    const clearCart = () => {
        setCartItems([]);
        setTotal(0);
    }

    const value = {
        cartItems,
        total,
        fetchCart,
        handleAddToCart,
        handleRemoveFromCart,
        clearCart
    };

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
};