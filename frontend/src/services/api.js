// services/api.js
import axios from 'axios';

const API_URL = 'http://localhost:5000/api'; // Your backend URL

export const getProducts = () => axios.get(`${API_URL}/products`);
export const getCart = () => axios.get(`${API_URL}/cart`);
export const addToCart = (productId, quantity) => axios.post(`${API_URL}/cart`, { productId, quantity });
export const removeFromCart = (id) => axios.delete(`${API_URL}/cart/${id}`);
export const checkout = () => axios.post(`${API_URL}/checkout`);