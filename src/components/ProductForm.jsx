const ProductForm = ({ formData, handleInputChange, handleSubmit }) => {
  return (
    <div className="lg:col-span-1 bg-slate-900 border border-slate-800 p-6 rounded-xl h-fit">
      <h2 className="text-xl font-bold text-slate-200 mb-4">Register New Item</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">Item Name</label>
          <input type="text" name="name" value={formData.name} onChange={handleInputChange} required className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-emerald-500" placeholder="e.g. Heavy Copper Rod" />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">Raw Material</label>
          <select name="rawMaterial" value={formData.rawMaterial} onChange={handleInputChange} className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-emerald-500">
            <option value="Gold">Gold</option>
            <option value="Silver">Silver</option>
            <option value="Copper">Copper</option>
            <option value="Aluminum">Aluminum</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">Making Charge / Kg (₹)</label>
          <input type="number" name="makingChargePerKg" value={formData.makingChargePerKg} onChange={handleInputChange} required className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-emerald-500" placeholder="0.00" />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">Initial Stock Weight (Kg)</label>
          <input type="number" name="totalStockWeightInKg" value={formData.totalStockWeightInKg} onChange={handleInputChange} className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-emerald-500" placeholder="0" />
        </div>
        <button type="submit" className="w-full bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold py-2.5 rounded-lg text-sm transition-colors duration-200 cursor-pointer">Add To Inventory</button>
      </form>
    </div>
  );
};

export default ProductForm;