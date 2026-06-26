import { useState, useEffect } from 'react';
import { getTransactions } from '../services/api';

const TransactionHistory = () => {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    loadTransactions();
  }, []);

  const loadTransactions = async () => {
    try {
      const res = await getTransactions();
      setTransactions(res.data);
    } catch (err) {
      console.error("Error fetching transactions", err);
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 mt-6">
      <h2 className="text-xl font-bold text-slate-200 mb-6">Transaction Ledger</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-400">
          <thead className="text-xs uppercase bg-slate-950/50 text-slate-500">
            <tr>
              <th className="px-4 py-3 rounded-tl-lg">Date & Time</th>
              <th className="px-4 py-3">Item Name</th>
              <th className="px-4 py-3">Material</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3 rounded-tr-lg text-right">Weight (Kg)</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((t) => (
              <tr key={t._id} className="border-b border-slate-800/50 hover:bg-slate-800/20 transition-colors">
                <td className="px-4 py-3 font-medium text-slate-300">
                  {new Date(t.createdAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}
                </td>
                <td className="px-4 py-3 text-slate-200">{t.product?.name || 'Deleted Item'}</td>
                <td className="px-4 py-3">{t.product?.rawMaterial || '-'}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 rounded text-xs font-bold ${t.type === 'IN' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'}`}>
                    {t.type}
                  </span>
                </td>
                <td className="px-4 py-3 text-right font-bold text-slate-200">{t.weight}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {transactions.length === 0 && (
          <div className="text-center py-8 text-slate-500">No transactions recorded yet.</div>
        )}
      </div>
    </div>
  );
};

export default TransactionHistory;