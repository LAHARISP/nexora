// components/CheckoutForm.js
import React, { useState } from 'react';
import * as api from '../services/api';
import { useCart } from '../context/CartContext';
import ReceiptModal from './ReceiptModal';

const CheckoutForm = ({ onSuccess }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [receipt, setReceipt] = useState(null);
    const { clearCart } = useCart();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // The name/email aren't used, but it's good practice
            const { data } = await api.checkout({ name, email });
            setReceipt(data); // Show the receipt
            clearCart(); // Clear cart state in frontend
            onSuccess(); // Hide the form
        } catch (error) {
            console.error('Checkout failed:', error);
        }
    };

    if (receipt) {
        return <ReceiptModal receipt={receipt} onClose={() => setReceipt(null)} />;
    }

    return (
        <form onSubmit={handleSubmit} className="checkout-form">
            <h3>Checkout</h3>
            <input 
                type="text" 
                placeholder="Name" 
                value={name} 
                onChange={(e) => setName(e.target.value)} 
                required 
            />
            <input 
                type="email" 
                placeholder="Email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                required 
            />
            <button type="submit">Complete Purchase</button>
        </form>
    );
};
export default CheckoutForm;