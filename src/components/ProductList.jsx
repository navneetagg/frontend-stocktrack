import ProductCard from './ProductCard';

const ProductList = ({ products, handleDelete, handleStockUpdate }) => {
  return (
    <div className="lg:col-span-3 space-y-4">
      <h2 className="text-xl font-bold text-slate-200">Current Godown Stock</h2>
      
      {products.length === 0 ? (
        <div className="bg-slate-900 border border-slate-800 border-dashed rounded-xl p-12 text-center text-slate-500">
          No products found. Add a product from the left panel to start tracking.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {products.map((product) => (
            <ProductCard 
              key={product._id} 
              product={product} 
              handleDelete={handleDelete} 
              handleStockUpdate={handleStockUpdate} 
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductList;