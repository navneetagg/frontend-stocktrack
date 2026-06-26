import axios from 'axios';

const API = axios.create({
    baseURL:  'https://backend-stocktrack.onrender.com/api'
});

export const getProducts = () => API.get('/products');
export const addProduct = (productData) => API.post('/products', productData);
export const updateStock = (id, weightChange) => API.put(`/products/${id}`, { weightChange });
export const deleteProduct = (id) => API.delete(`/products/${id}`);
export const getTransactions = () => API.get('/transactions');