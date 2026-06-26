import { useState } from 'react';

const ProductCard = ({ product, handleDelete, handleStockUpdate }) => {
  const [weightChange, setWeightChange] = useState('');

  const onUpdateClick = (type) => {
    handleStockUpdate(product._id, type, weightChange);
    setWeightChange(''); 
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 hover:border-slate-700 transition-all duration-200 flex flex-col justify-between">
      <div>
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-lg font-bold text-slate-100">{product.name}</h3>
            <span className="inline-block bg-slate-800 border border-slate-700 text-slate-300 text-xs px-2 py-0.5 rounded mt-1 font-medium">{product.rawMaterial}</span>
          </div>
          <button onClick={() => handleDelete(product._id)} className="text-slate-500 hover:text-rose-400 transition-colors cursor-pointer text-sm font-medium">Delete</button>
        </div>

        <div className="grid grid-cols-2 gap-3 my-4 bg-slate-950/50 p-3 rounded-lg border border-slate-900">
          <div>
            <p className="text-[10px] font-semibold uppercase text-slate-500">Stock Weight</p>
            <p className="text-base font-bold text-slate-200">{product.totalStockWeightInKg} Kg</p>
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase text-slate-500">Selling Price / Kg</p>
            <p className="text-base font-bold text-cyan-400">₹{product.sellingPricePerKg?.toFixed(2)}</p>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800 pt-4 mt-2">
        <p className="text-[10px] font-semibold uppercase text-slate-400 mb-2">Record Transaction</p>
        <div className="flex gap-2">
          <input type="number" value={weightChange} onChange={(e) => setWeightChange(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500" placeholder="Weight in Kg" />
          <button onClick={() => onUpdateClick('add')} className="bg-emerald-500/10 hover:bg-emerald-500 hover:text-slate-950 border border-emerald-500/30 text-emerald-400 font-bold px-3 py-1.5 rounded-lg text-xs transition-all duration-200 cursor-pointer">IN</button>
          <button onClick={() => onUpdateClick('remove')} className="bg-rose-500/10 hover:bg-rose-500 hover:text-slate-950 border border-rose-500/30 text-rose-400 font-bold px-3 py-1.5 rounded-lg text-xs transition-all duration-200 cursor-pointer">OUT</button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;