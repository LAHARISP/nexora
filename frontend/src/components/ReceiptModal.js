// components/ReceiptModal.js
import React from 'react';

const ReceiptModal = ({ receipt, onClose }) => {
    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <h2>Checkout Successful!</h2>
                <p><strong>Receipt ID:</strong> {receipt.receiptId}</p>
                <p><strong>Date:</strong> {new Date(receipt.checkoutTimestamp).toLocaleString()}</p>
                <hr />
                <h4>Items:</h4>
                {receipt.items.map(item => (
                    <p key={item._id}>{item.name} (x{item.quantity}) - ${item.price.toFixed(2)}</p>
                ))}
                <hr />
                <h3>Total: ${receipt.total}</h3>
                <button onClick={onClose}>Close</button>
            </div>
        </div>
    );
};
export default ReceiptModal;