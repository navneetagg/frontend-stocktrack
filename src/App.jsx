import { useState, useEffect, useMemo } from 'react';
import { Routes, Route } from 'react-router-dom';
import { getProducts, addProduct, updateStock, deleteProduct } from './services/api';
import Header from './components/Header';
import ProductForm from './components/ProductForm';
import ProductList from './components/ProductList';
import TransactionHistory from './components/TransactionHistory';

function App() {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({ name: '', rawMaterial: 'Gold', makingChargePerKg: '', totalStockWeightInKg: '' });

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const res = await getProducts();
      setProducts(res.data);
    } catch (err) {
      console.error("Error loading products", err);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addProduct({
        ...formData,
        makingChargePerKg: Number(formData.makingChargePerKg),
        totalStockWeightInKg: Number(formData.totalStockWeightInKg) || 0
      });
      setFormData({ name: '', rawMaterial: 'Gold', makingChargePerKg: '', totalStockWeightInKg: '' });
      loadProducts();
    } catch (err) {
      console.error("Error adding product", err);
    }
  };

  const handleStockUpdate = async (id, type, changeValue) => {
    const change = Number(changeValue || 0);
    if (!change || change <= 0) return;
    
    const finalChange = type === 'add' ? change : -change;
    try {
      await updateStock(id, finalChange);
      loadProducts();
    } catch (err) {
      console.error("Error updating stock", err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Kya aap is product ko delete karna chahte hain?")) {
      try {
        await deleteProduct(id);
        loadProducts();
      } catch (err) {
        console.error("Error deleting product", err);
      }
    }
  };

  const totalValuation = useMemo(() => {
    return products.reduce((sum, product) => {
      return sum + (product.totalStockWeightInKg * (product.sellingPricePerKg || 0));
    }, 0);
  }, [products]);

  return (
    <div className="bg-slate-950 min-h-screen text-slate-100 font-sans p-6">
      <div className="max-w-7xl mx-auto">
        <Header totalValuation={totalValuation} /> 
        
        <Routes>
          <Route path="/" element={
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              <ProductForm 
                formData={formData} 
                handleInputChange={handleInputChange} 
                handleSubmit={handleSubmit} 
              />
              <ProductList 
                products={products} 
                handleDelete={handleDelete} 
                handleStockUpdate={handleStockUpdate} 
              />
            </div>
          } />
          
          <Route path="/history" element={<TransactionHistory />} />
        </Routes>

      </div>
    </div>
  );
}

export default App;