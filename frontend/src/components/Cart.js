// components/Cart.js
import React, { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext';
import CheckoutForm from './CheckoutForm';

const Cart = () => {
    const { cartItems, total, fetchCart, handleRemoveFromCart } = useCart();
    const [showCheckout, setShowCheckout] = useState(false);

    useEffect(() => {
        fetchCart();
    }, [fetchCart]);

    return (
        <div className="cart">
            <h2>Your Cart</h2>
            {cartItems.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                <>
                    {cartItems.map(item => (
                        <div key={item._id} className="cart-item">
                            <span>{item.name} (x{item.quantity})</span>
                            <span>${(item.price * item.quantity).toFixed(2)}</span>
                            <button onClick={() => handleRemoveFromCart(item._id)}>
                                Remove
                            </button>
                        </div>
                    ))}
                    <hr />
                    <div className="cart-total">
                        <strong>Total: ${total.toFixed(2)}</strong>
                    </div>
                    <button onClick={() => setShowCheckout(true)} disabled={showCheckout}>
                        Proceed to Checkout
                    </button>
                </>
            )}
            {showCheckout && <CheckoutForm onSuccess={() => setShowCheckout(false)} />}
        </div>
    );
};
export default Cart;